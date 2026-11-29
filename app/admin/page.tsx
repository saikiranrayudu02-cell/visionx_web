import React from 'react';
import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { listAgents, listPhoneNumbers } from '@/lib/omnidimension/client';
import { AdminDashboard } from './admin-dashboard';
import { AdminLogin } from './admin-login';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin Portal',
  description: 'Internal CRM and voice agent management portal.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  type AdminDashboardProps = React.ComponentProps<typeof AdminDashboard>;
  let quoteLeads: AdminDashboardProps['quoteLeads'] = [];
  let crmLeads: AdminDashboardProps['crmLeads'] = [];
  let voiceCalls: AdminDashboardProps['voiceCalls'] = [];
  let campaigns: AdminDashboardProps['campaigns'] = [];
  let auditLogs: AdminDashboardProps['auditLogs'] = [];
  let agents: AdminDashboardProps['agents'] = [];
  let phoneNumbers: AdminDashboardProps['phoneNumbers'] = [];

  try {
    const data = await Promise.all([
      db.quoteLead.findMany({ orderBy: { createdAt: 'desc' } }).catch(() => []),
      db.lead.findMany({ orderBy: { createdAt: 'desc' } }).catch(() => []),
      db.voiceCall.findMany({ orderBy: { callDate: 'desc' } }).catch(() => []),
      db.campaign.findMany({ orderBy: { createdAt: 'desc' } }).catch(() => []),
      db.adminAuditLog.findMany({ orderBy: { createdAt: 'desc' } }).catch(() => []),
      listAgents().catch(() => []),
      listPhoneNumbers().catch(() => []),
    ]);

    quoteLeads = data[0];
    crmLeads = data[1];
    voiceCalls = data[2];
    campaigns = data[3];
    auditLogs = data[4];
    agents = data[5];
    phoneNumbers = data[6];
  } catch (error) {
    console.error('Failed to load admin dashboard data on server:', error);
  }

  return (
    <AdminDashboard
      quoteLeads={quoteLeads}
      crmLeads={crmLeads}
      voiceCalls={voiceCalls}
      campaigns={campaigns}
      auditLogs={auditLogs}
      agents={agents}
      phoneNumbers={phoneNumbers}
    />
  );
}
