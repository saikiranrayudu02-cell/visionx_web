'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export interface LoginResponse {
  success?: boolean;
  error?: string;
}

export async function loginAdmin(prevState: LoginResponse | null, formData: FormData): Promise<LoginResponse> {
  const username = (formData.get('username') as string || '').trim();
  const password = formData.get('password') as string;
  
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'visionxadmin123';

  let success = false;

  if (username === adminUsername && password === adminPassword) {
    const cookieStore = await cookies();
    cookieStore.set('admin_session', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    success = true;
  }

  if (success) {
    redirect('/admin');
  } else {
    return { error: 'Incorrect username or password.' };
  }
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
}

// ==========================================
// VOICE AI CRM SERVER ACTIONS
// ==========================================

import { db } from '@/lib/db';
import { dispatchCall, getAgent, attachNumberToAgent, detachNumberFromAgent } from '@/lib/omnidimension/client';

export async function triggerOutboundCall(agentId: string, leadId: string, reason?: string) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';
  if (!isAuthenticated) throw new Error('Unauthorized');

  const lead = await db.lead.findUnique({ where: { id: leadId } });
  if (!lead) throw new Error('Lead not found');

  // Verify number format
  if (!lead.phone) throw new Error('Lead has no phone number.');

  let agentName = 'AI Agent';
  try {
    const agent = await getAgent(agentId);
    agentName = agent.name || 'AI Agent';
  } catch (e) {
    console.warn(`Failed to fetch agent info for ${agentId}:`, e);
  }

  const dispatchResult = await dispatchCall(agentId, lead.phone, {
    name: lead.name,
    email: lead.email,
    lead_id: lead.id,
    requirement: reason || lead.requirement || 'Callback request',
    source: 'ADMIN_TRIGGER',
  });

  const call = await db.voiceCall.create({
    data: {
      omnidimCallId: dispatchResult.call_id,
      agentId,
      agentName,
      leadId: lead.id,
      customerName: lead.name,
      phone: lead.phone,
      email: lead.email,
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
      payload: JSON.stringify({ omnidimCallId: dispatchResult.call_id, method: 'manual_trigger' }),
    },
  });

  await db.adminAuditLog.create({
    data: {
      action: 'Call initiated',
      details: `Triggered outbound AI call to ${lead.name} (${lead.phone}) using agent ${agentName}`,
    },
  });

  revalidatePath('/admin');
  return { success: true, callId: call.id };
}

export async function triggerDirectCall(agentId: string, name: string, phone: string, reason?: string) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';
  if (!isAuthenticated) throw new Error('Unauthorized');

  if (!phone || phone.length < 5) throw new Error('Invalid phone number.');

  // Find or create lead first (fuzzy matching last 10 digits)
  const cleanP = phone.replace(/\D/g, '');
  let lead = await db.lead.findFirst({
    where: {
      phone: {
        contains: cleanP.slice(-10)
      }
    }
  });

  if (!lead) {
    lead = await db.lead.create({
      data: {
        name: name || `Direct Call ${phone.slice(-4)}`,
        phone: phone,
        email: '',
        leadStatus: 'NEW',
        leadTemperature: 'WARM',
        source: 'DIRECT_DIAL',
      }
    });
  }

  let agentName = 'AI Agent';
  try {
    const agent = await getAgent(agentId);
    agentName = agent.name || 'AI Agent';
  } catch (e) {
    console.warn(`Failed to fetch agent info:`, e);
  }

  const dispatchResult = await dispatchCall(agentId, phone, {
    name: lead.name,
    lead_id: lead.id,
    requirement: reason || 'Direct manual dial call',
    source: 'ADMIN_DIRECT_DIAL',
  });

  const call = await db.voiceCall.create({
    data: {
      omnidimCallId: dispatchResult.call_id,
      agentId,
      agentName,
      leadId: lead.id,
      customerName: lead.name,
      phone: lead.phone,
      direction: 'OUTBOUND',
      status: 'IN PROGRESS',
      callDate: new Date(),
    }
  });

  await db.voiceCallEvent.create({
    data: {
      callId: call.id,
      leadId: lead.id,
      eventType: 'CALL_CREATED',
      payload: JSON.stringify({ omnidimCallId: dispatchResult.call_id, method: 'direct_dial' }),
    },
  });

  await db.adminAuditLog.create({
    data: {
      action: 'Direct dial call initiated',
      details: `Dispatched direct manual call to ${lead.name} (${phone}) using agent ${agentName}`,
    },
  });

  revalidatePath('/admin');
  return { success: true, callId: call.id };
}

export async function createBulkCampaign(name: string, agentId: string, leadIds: string[]) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';
  if (!isAuthenticated) throw new Error('Unauthorized');

  if (leadIds.length === 0) throw new Error('At least one lead is required to build a campaign.');

  let agentName = 'Campaign Agent';
  try {
    const agent = await getAgent(agentId);
    agentName = agent.name || 'Campaign Agent';
  } catch (e) {
    console.warn(e);
  }

  const campaign = await db.campaign.create({
    data: {
      name,
      agentId,
      agentName,
      status: 'QUEUED',
      totalLeads: leadIds.length,
      queued: leadIds.length,
    },
  });

  // Map campaign leads
  await db.campaignLead.createMany({
    data: leadIds.map((leadId) => ({
      campaignId: campaign.id,
      leadId,
      status: 'QUEUED',
    })),
  });

  await db.adminAuditLog.create({
    data: {
      action: 'Campaign created',
      details: `Created campaign "${name}" with ${leadIds.length} leads for agent ${agentName}`,
    },
  });

  revalidatePath('/admin');
  return { success: true, campaignId: campaign.id };
}

export async function updateCampaignStatus(campaignId: string, status: 'QUEUED' | 'RUNNING' | 'PAUSED' | 'CANCELLED') {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';
  if (!isAuthenticated) throw new Error('Unauthorized');

  const campaign = await db.campaign.update({
    where: { id: campaignId },
    data: { status },
  });

  // If running, we simulate dialing the leads in a non-blocking queue
  if (status === 'RUNNING') {
    // Spawn campaign runner asynchronously
    runCampaignCalls(campaignId).catch((err) => console.error('Campaign execution failure:', err));
  }

  await db.adminAuditLog.create({
    data: {
      action: `Campaign ${status.toLowerCase()}`,
      details: `Updated status of campaign "${campaign.name}" to ${status}`,
    },
  });

  revalidatePath('/admin');
  return { success: true };
}

export async function updatePhoneNumberAttach(numberId: string, agentId: string | null) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';
  if (!isAuthenticated) throw new Error('Unauthorized');

  if (agentId) {
    await attachNumberToAgent(numberId, agentId);
    await db.adminAuditLog.create({
      data: {
        action: 'Settings changed',
        details: `Attached phone number ${numberId} to agent ${agentId}`,
      },
    });
  } else {
    // detach require agentId mapping in OmniDimension API typically, or we detach
    // If agentId is null we pass a dummy or detach directly
    await detachNumberFromAgent(numberId, '');
    await db.adminAuditLog.create({
      data: {
        action: 'Settings changed',
        details: `Detached phone number ${numberId} from agent`,
      },
    });
  }

  revalidatePath('/admin');
  return { success: true };
}

export async function createCrmLead(data: {
  name: string;
  phone: string;
  email: string;
  company?: string;
  requirement?: string;
  preferredLanguage?: string;
}) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';
  if (!isAuthenticated) throw new Error('Unauthorized');

  const lead = await db.lead.create({
    data: {
      ...data,
      leadStatus: 'NEW',
      leadTemperature: 'WARM',
    },
  });

  await db.adminAuditLog.create({
    data: {
      action: 'Lead updated',
      details: `Manually created CRM lead: ${data.name} (${data.phone})`,
    },
  });

  revalidatePath('/admin');
  return { success: true, leadId: lead.id };
}

export async function updateCrmLead(leadId: string, updates: Parameters<typeof db.lead.update>[0]['data']) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';
  if (!isAuthenticated) throw new Error('Unauthorized');

  const lead = await db.lead.update({
    where: { id: leadId },
    data: updates,
  });

  await db.adminAuditLog.create({
    data: {
      action: 'Lead updated',
      details: `Updated CRM lead: ${lead.name}`,
    },
  });

  revalidatePath('/admin');
  return { success: true };
}

// Helper to run campaign calls with concurrency and rate limits
async function runCampaignCalls(campaignId: string) {
  const campaignLeads = await db.campaignLead.findMany({
    where: { campaignId, status: 'QUEUED' },
    include: { lead: true },
  });

  const campaign = await db.campaign.findUnique({ where: { id: campaignId } });
  if (!campaign || campaign.status !== 'RUNNING') return;

  console.log(`Campaign ${campaign.name} runner started. Leads to dial: ${campaignLeads.length}`);

  // Rate Limit / Concurrency Control: Call leads sequentially with a 2-second delay
  for (const campaignLead of campaignLeads) {
    // Re-fetch campaign to verify it wasn't paused or cancelled mid-flight
    const currentCampaign = await db.campaign.findUnique({ where: { id: campaignId } });
    if (!currentCampaign || currentCampaign.status !== 'RUNNING') {
      console.log(`Campaign ${campaign.name} was paused or cancelled. Stopping dialer.`);
      break;
    }

    try {
      // Mark lead as calling
      await db.campaignLead.update({
        where: { id: campaignLead.id },
        data: { status: 'CALLING' },
      });

      await db.campaign.update({
        where: { id: campaignId },
        data: {
          queued: { decrement: 1 },
          calling: { increment: 1 },
        },
      });

      // Dispatch call
      const dispatchResult = await dispatchCall(campaign.agentId, campaignLead.lead.phone, {
        name: campaignLead.lead.name,
        email: campaignLead.lead.email,
        lead_id: campaignLead.lead.id,
        campaign_id: campaignId,
        source: 'CAMPAIGN',
      });

      // Create VoiceCall record
      await db.voiceCall.create({
        data: {
          omnidimCallId: dispatchResult.call_id,
          agentId: campaign.agentId,
          agentName: campaign.agentName,
          leadId: campaignLead.lead.id,
          customerName: campaignLead.lead.name,
          phone: campaignLead.lead.phone,
          email: campaignLead.lead.email,
          direction: 'OUTBOUND',
          status: 'IN PROGRESS',
          callDate: new Date(),
        },
      });

      // Update campaign lead with call ID
      await db.campaignLead.update({
        where: { id: campaignLead.id },
        data: { status: 'COMPLETED', callId: dispatchResult.call_id },
      });

      await db.campaign.update({
        where: { id: campaignId },
        data: {
          calling: { decrement: 1 },
          completed: { increment: 1 },
        },
      });
    } catch (err) {
      console.error(`Campaign lead ${campaignLead.lead.name} call failed:`, err);
      
      await db.campaignLead.update({
        where: { id: campaignLead.id },
        data: { status: 'FAILED' },
      });

      await db.campaign.update({
        where: { id: campaignId },
        data: {
          calling: { decrement: 1 },
          failed: { increment: 1 },
        },
      });
    }

    // 2-second rate limit delay between dispatches
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }

  // Final campaign evaluation
  const updatedCampaign = await db.campaign.findUnique({ where: { id: campaignId } });
  if (updatedCampaign && updatedCampaign.queued === 0 && updatedCampaign.calling === 0) {
    const successRate = updatedCampaign.completed > 0 
      ? (updatedCampaign.completed / updatedCampaign.totalLeads) * 100 
      : 0;

    await db.campaign.update({
      where: { id: campaignId },
      data: {
        status: 'COMPLETED',
        successRate,
      },
    });

    console.log(`Campaign ${campaign.name} complete. Success rate: ${successRate}%`);
  }
}
