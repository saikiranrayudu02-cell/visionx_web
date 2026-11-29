import { NextRequest, NextResponse } from 'next/server';
import { createVoiceSession, listAgents } from '@/lib/omnidimension/client';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { agentId, name, email, phone, requirement, language } = body;

    // 1. Dynamic Agent Lookup by Language
    let targetAgentId = agentId;
    if (!targetAgentId) {
      const agents = await listAgents().catch(() => []);
      const matched = agents.find(a => 
        (a.language && a.language.toLowerCase() === (language || 'english').toLowerCase()) ||
        (a.name && a.name.toLowerCase().includes((language || 'english').toLowerCase()))
      );
      targetAgentId = matched ? matched.id : (agents[0]?.id || process.env.OMNIDIM_DEFAULT_AGENT_ID);
    }

    if (!targetAgentId) {
      return NextResponse.json({ error: 'No active Voice AI agent is configured or available.' }, { status: 400 });
    }

    // 1. Create or Find Lead in DB to pass CRM context
    let leadId = '';
    if (phone) {
      const existingLead = await db.lead.findFirst({
        where: { phone: phone },
      });

      if (existingLead) {
        leadId = existingLead.id;
      } else {
        const newLead = await db.lead.create({
          data: {
            name: name || `Web Visitor`,
            phone: phone,
            email: email || '',
            requirement: requirement || 'Web Voice Live Demo',
            preferredLanguage: language || 'English',
            source: 'WEB_DEMO',
            leadStatus: 'NEW',
          },
        });
        leadId = newLead.id;
      }
    }

    // 2. Prepare safe customer context
    const customVariables: Record<string, unknown> = {
      name: name || 'Web Visitor',
      email: email || '',
      lead_id: leadId,
      requirement: requirement || 'Techie Guys Web Demo Call',
      preferred_language: language || 'English',
      source: 'WEB_DEMO',
    };

    console.log(`Creating voice session for Agent: ${targetAgentId} with context:`, customVariables);

    // 3. Call OmniDimension API to get short-lived WebSocket URL
    const session = await createVoiceSession(targetAgentId, customVariables);

    // 4. Return ws_url and session ID securely (API key is hidden on server)
    return NextResponse.json({
      wsUrl: session.ws_url,
      sessionId: session.session_id,
      leadId: leadId,
    });
  } catch (error: unknown) {
    console.error('Failed to create voice session:', error);
    const message = error instanceof Error ? error.message : 'Failed to initialize voice session';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
