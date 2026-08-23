import React from 'react';
import { cookies } from 'next/headers';
import { db } from '@/lib/db';
import { AdminDashboard, Lead } from './admin-dashboard';
import { AdminLogin } from './admin-login';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get('admin_session')?.value === 'true';

  if (!isAuthenticated) {
    return <AdminLogin />;
  }

  // Fetch all quote leads from database ordered by newest first
  let leads: Lead[] = [];
  try {
    leads = await db.quoteLead.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  } catch (error) {
    console.error('Database query failed:', error);
  }

  return <AdminDashboard leads={leads} />;
}
