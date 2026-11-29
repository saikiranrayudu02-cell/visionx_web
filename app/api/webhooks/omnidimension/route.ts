import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { normalizeOmniCall } from '@/lib/omnidimension/client';

export const dynamic = 'force-dynamic';

function cleanPhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

function phonesMatch(p1: string, p2: string): boolean {
  const c1 = cleanPhone(p1);
  const c2 = cleanPhone(p2);
  if (!c1 || !c2) return false;
  return c1.slice(-10) === c2.slice(-10);
}

export async function POST(req: NextRequest) {
  try {
    // 1. Webhook Security Verification
    const token = req.nextUrl.searchParams.get('token');
    const expectedToken = process.env.OMNIDIM_WEBHOOK_SECRET || 'visionx-secret-webhook-key';
    
    if (token !== expectedToken) {
      console.warn('Unauthorized webhook request block.');
      return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
    }

    const payload = await req.json();
    console.log('Received OmniDimension Webhook payload:', JSON.stringify(payload));

    // Validate payload structure
    const omnidimCallId = payload.id || payload.call_id || payload.omnidim_call_id;
    const phone = payload.phone || payload.to_number || payload.phone_number;

    if (!omnidimCallId || !phone) {
      console.warn('Webhook payload missing required fields.');
      return NextResponse.json({ error: 'Bad Request: Missing call_id or phone' }, { status: 400 });
    }

    // Normalize call data
    const normalized = normalizeOmniCall(payload);

    // 2. Find or Create Related Lead
    let relatedLead = null;
    const allLeads = await db.lead.findMany();
    relatedLead = allLeads.find((l) => phonesMatch(l.phone, normalized.phone));

    if (!relatedLead) {
      // Unknown caller - Automatically create a Lead (especially useful for INBOUND)
      console.log(`Unknown caller ${normalized.phone}. Creating new lead...`);
      const extractedName = payload.call_report?.extracted_variables?.name || payload.customer_name || `Caller ${normalized.phone.slice(-4)}`;
      const extractedEmail = payload.call_report?.extracted_variables?.email || payload.email || '';
      const extractedCompany = payload.call_report?.extracted_variables?.company || '';
      const requirement = payload.call_report?.summary || 'Inbound voice call';

      relatedLead = await db.lead.create({
        data: {
          name: extractedName,
          phone: normalized.phone,
          email: extractedEmail,
          company: extractedCompany,
          requirement: requirement,
          leadStatus: 'NEW',
          leadTemperature: 'WARM',
          source: normalized.direction === 'INBOUND' ? 'INBOUND_CALL' : 'OUTBOUND_CALL',
        },
      });
    }

    // 3. Idempotency Check: Upsert Voice Call record
    let voiceCall = await db.voiceCall.findFirst({
      where: {
        OR: [
          { omnidimCallId: normalized.omnidimCallId },
          { omnidimCallId: normalized.requestId }
        ]
      },
    });

    const dbCallData = {
      omnidimCallId: normalized.omnidimCallId,
      agentId: normalized.agentId,
      agentName: normalized.agentName,
      leadId: relatedLead.id,
      customerName: relatedLead.name,
      phone: normalized.phone,
      email: relatedLead.email || normalized.email,
      direction: normalized.direction,
      status: normalized.status,
      channelType: normalized.channelType,
      callDate: normalized.callDate,
      startTime: normalized.startTime,
      endTime: normalized.endTime,
      durationSeconds: normalized.durationSeconds,
      language: normalized.language,
      sentiment: normalized.sentiment,
      sentimentDetails: normalized.sentimentDetails,
      summary: normalized.summary,
      transcript: normalized.transcript,
      recordingUrl: normalized.recordingUrl,
      internalRecordingUrl: normalized.internalRecordingUrl,
      recordingAvailableAt: normalized.recordingAvailableAt,
      cost: normalized.cost,
      costInr: ('costInr' in normalized ? (normalized as { costInr?: number }).costInr : 0) || 0.0,
      currency: normalized.currency,
      followUpRequired: normalized.followUpRequired,
      followUpTime: normalized.followUpTime,
      rawPayload: normalized.rawPayload,
    };

    if (voiceCall) {
      console.log(`Updating existing call record ${omnidimCallId}`);
      voiceCall = await db.voiceCall.update({
        where: { id: voiceCall.id },
        data: dbCallData,
      });
    } else {
      console.log(`Creating new call record ${omnidimCallId}`);
      voiceCall = await db.voiceCall.create({
        data: dbCallData,
      });
    }

    // 4. Update Lead status and last call metrics
    const leadUpdates: Parameters<typeof db.lead.update>[0]['data'] = {
      lastCallId: voiceCall.id,
      lastContactedAt: new Date(),
    };

    // Analyze call outcomes to update Lead Status/Temperature
    if (normalized.status === 'COMPLETED') {
      leadUpdates.leadStatus = 'CONTACTED';
      
      // Parse sentiment to update temperature
      if (normalized.sentiment === 'POSITIVE') {
        leadUpdates.leadTemperature = 'HOT';
      } else if (normalized.sentiment === 'NEGATIVE') {
        leadUpdates.leadTemperature = 'COLD';
      }

      // Check for follow up scheduling
      if (normalized.followUpRequired && normalized.followUpTime) {
        leadUpdates.nextFollowUpAt = normalized.followUpTime;
        leadUpdates.leadStatus = 'FOLLOW_UP';
      }

      // Map keywords in summary to statuses
      const summaryText = (normalized.summary || '').toLowerCase();
      if (summaryText.includes('demo') || summaryText.includes('schedule a demo')) {
        leadUpdates.leadStatus = 'DEMO_REQUESTED';
      } else if (summaryText.includes('quote') || summaryText.includes('pricing') || summaryText.includes('quotation')) {
        leadUpdates.leadStatus = 'QUOTATION_REQUESTED';
      } else if (summaryText.includes('not interested') || summaryText.includes('refused')) {
        leadUpdates.leadStatus = 'NOT_INTERESTED';
        leadUpdates.leadTemperature = 'COLD';
      } else if (summaryText.includes('do not call') || summaryText.includes('remove from list')) {
        leadUpdates.leadStatus = 'DO_NOT_CONTACT';
      }
    } else if (['BUSY', 'FAILED', 'NO ANSWER'].includes(normalized.status)) {
      leadUpdates.leadStatus = 'CONTACTED'; // attempted contact
    }

    await db.lead.update({
      where: { id: relatedLead.id },
      data: leadUpdates,
    });

    // 5. Audit Logging - Write to VoiceCallEvent
    await db.voiceCallEvent.create({
      data: {
        callId: voiceCall.id,
        leadId: relatedLead.id,
        eventType: 'WEBHOOK_RECEIVED',
        payload: JSON.stringify({
          status: normalized.status,
          direction: normalized.direction,
          sentiment: normalized.sentiment,
          leadStatusNew: leadUpdates.leadStatus,
        }),
      },
    });

    if (normalized.recordingUrl) {
      await db.voiceCallEvent.create({
        data: {
          callId: voiceCall.id,
          leadId: relatedLead.id,
          eventType: 'RECORDING_AVAILABLE',
          payload: JSON.stringify({ recordingUrl: normalized.recordingUrl }),
        },
      });
    }

    if (normalized.transcript) {
      await db.voiceCallEvent.create({
        data: {
          callId: voiceCall.id,
          leadId: relatedLead.id,
          eventType: 'TRANSCRIPT_AVAILABLE',
          payload: JSON.stringify({ transcriptLength: normalized.transcript.length }),
        },
      });
    }

    return NextResponse.json({ success: true, callId: voiceCall.id, leadId: relatedLead.id });
  } catch (error: unknown) {
    console.error('Webhook processing failure:', error);
    // User-friendly error message, scrub secrets/sensitive traces
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
