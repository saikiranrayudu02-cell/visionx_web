'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { dispatchCall, listAgents } from '@/lib/omnidimension/client';

export interface ActionResponse {
  success?: boolean;
  error?: string;
}

function formatOutboundPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, ''); // keep only digits
  if (cleaned.length === 10) {
    return `+91${cleaned}`;
  }
  if (cleaned.length > 10 && !phone.startsWith('+')) {
    return `+${cleaned}`;
  }
  return phone.startsWith('+') ? phone : `+${phone}`;
}

export async function createQuoteLead(prevState: ActionResponse | null, formData: FormData): Promise<ActionResponse> {
  const name = (formData.get('name') as string || '').trim();
  const mobileRaw = (formData.get('mobile') as string || '').trim();
  const email = (formData.get('email') as string || '').trim();
  const address = (formData.get('address') as string || '').trim();
  const purpose = (formData.get('purpose') as string || '').trim();

  if (!name || !email || !mobileRaw || !address || !purpose) {
    return { error: 'All fields required.' };
  }

  const mobile = formatOutboundPhone(mobileRaw);

  try {
    // Create legacy QuoteLead to ensure existing dashboard remains unaffected
    const quoteLead = await db.quoteLead.create({
      data: {
        name,
        email,
        mobile,
        address,
        purpose,
      },
    });

    // Create or update CRM Lead record
    let lead = await db.lead.findFirst({
      where: { phone: mobile },
    });

    if (lead) {
      lead = await db.lead.update({
        where: { id: lead.id },
        data: {
          name,
          email,
          requirement: purpose,
          notes: `Updated from web form. Previous address: ${lead.notes || 'None'}. New: ${address}`,
          leadStatus: 'NEW',
          updatedAt: new Date(),
        },
      });
    } else {
      lead = await db.lead.create({
        data: {
          name,
          phone: mobile,
          email,
          requirement: purpose,
          notes: `Location: ${address}`,
          source: 'WEBSITE',
          leadStatus: 'NEW',
          leadTemperature: 'WARM',
        },
      });
    }

    // Safely dispatch the outbound Voice AI call using OmniDimension (non-blocking)
    try {
      let agentId = process.env.OMNIDIM_DEFAULT_AGENT_ID;
      if (!agentId) {
        const agents = await listAgents().catch(() => []);
        if (agents && agents.length > 0) {
          agentId = agents[0].id;
        }
      }

      if (agentId) {
        console.log(`Triggering outbound Voice AI call for Lead: ${lead.id} using Agent: ${agentId} to: ${mobile}`);
        const dispatchResult = await dispatchCall(agentId, mobile, {
          name,
          customer_name: name,
          email,
          lead_id: lead.id,
          requirement: purpose,
          project_requirement: purpose,
          description: purpose,
          project_description: purpose,
          source: 'WEBSITE',
        });

        if (dispatchResult && dispatchResult.call_id) {
          // Track the call in our DB immediately as IN_PROGRESS
          const call = await db.voiceCall.create({
            data: {
              omnidimCallId: dispatchResult.call_id,
              agentId: agentId,
              agentName: 'AI Agent',
              leadId: lead.id,
              customerName: name,
              phone: mobile,
              email: email,
              direction: 'OUTBOUND',
              status: 'IN PROGRESS',
              callDate: new Date(),
            },
          });

          await db.voiceCallEvent.create({
            data: {
              callId: call.id,
              leadId: lead.id,
              eventType: 'CALL_CREATED',
              payload: JSON.stringify({ omnidimCallId: dispatchResult.call_id, status: 'dispatched' }),
            },
          });
        }
      } else {
        console.warn('No default or active OmniDimension agent found to trigger outbound call.');
      }
    } catch (dispatchErr) {
      console.error('Failed to trigger outbound Voice AI call (CRM/API error):', dispatchErr);
    }

    revalidatePath('/admin');
    return { success: true };
  } catch (err: any) {
    console.error('Failed to create quote lead:', err);
    return { error: 'Failed to submit quote. Please try again.' };
  }
}
