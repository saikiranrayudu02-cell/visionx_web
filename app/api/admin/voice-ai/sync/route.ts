import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { listCallLogs, normalizeOmniCall } from '@/lib/omnidimension/client';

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
    // 1. Authenticate Request using Admin Cookie
    const cookieStore = await cookies();
    const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';
    if (!isAuthenticated) {
      return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
    }

    let body: { pageno?: number; pagesize?: number; agentid?: string; call_status?: string } = {};
    try {
      const contentType = req.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        body = await req.json().catch(() => ({}));
      }
    } catch {}
    const pageno = body.pageno || 1;
    const pagesize = body.pagesize || 50;
    const agentid = body.agentid || undefined;
    const call_status = body.call_status || undefined;

    console.log(`Sync started: Page ${pageno}, Size ${pagesize}, Agent: ${agentid || 'All'}`);

    // 3. Fetch logs from OmniDimension
    const response = await listCallLogs({
      pageno,
      pagesize,
      agentid,
      call_status,
    });

    const logs = response.logs || [];
    let createdCount = 0;
    let updatedCount = 0;

    // Get all leads for phone matching
    const allLeads = await db.lead.findMany();

    // 4. Process logs in a loop (idempotent upsert)
    for (const log of logs) {
      const normalized = normalizeOmniCall(log);
      if (!normalized.omnidimCallId) continue;

      // Find or create lead
      let relatedLead = allLeads.find((l) => phonesMatch(l.phone, normalized.phone));
      if (!relatedLead) {
        relatedLead = await db.lead.create({
          data: {
            name: log.customer_name || `Sync Lead ${normalized.phone.slice(-4)}`,
            phone: normalized.phone,
            email: log.email || '',
            leadStatus: 'NEW',
            leadTemperature: 'WARM',
            source: 'SYNC_RECONCILIATION',
          },
        });
        // Add new lead to local cache to prevent duplicates within the same loop
        allLeads.push(relatedLead);
      }

      // Upsert VoiceCall
      const existingCall = await db.voiceCall.findFirst({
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

      if (existingCall) {
        await db.voiceCall.update({
          where: { id: existingCall.id },
          data: dbCallData,
        });
        updatedCount++;
      } else {
        const createdCall = await db.voiceCall.create({
          data: dbCallData,
        });
        createdCount++;

        // Add Created Event
        await db.voiceCallEvent.create({
          data: {
            callId: createdCall.id,
            leadId: relatedLead.id,
            eventType: 'WEBHOOK_RECEIVED',
            payload: JSON.stringify({ source: 'sync', status: normalized.status }),
          },
        });
      }
    }

    // Write audit log
    await db.adminAuditLog.create({
      data: {
        action: 'Reconciliation sync triggered',
        details: `Synced page ${pageno}. Logs processed: ${logs.length}. Created: ${createdCount}. Updated: ${updatedCount}.`,
      },
    });

    return NextResponse.json({
      success: true,
      processed: logs.length,
      created: createdCount,
      updated: updatedCount,
    });
  } catch (error: unknown) {
    console.error('Manual reconciliation sync failed:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
