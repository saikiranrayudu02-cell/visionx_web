'use client';

import React, { useState, useTransition } from 'react';
import { motion } from 'framer-motion';
import { LogOut, RefreshCw, Mail, Calendar, Phone, MapPin, ClipboardList, Database } from 'lucide-react';
import { logoutAdmin } from '@/app/actions/admin';
import { useRouter } from 'next/navigation';

export interface Lead {
  id: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  purpose: string;
  createdAt: Date;
}

interface AdminDashboardProps {
  leads: Lead[];
}

export function AdminDashboard({ leads }: AdminDashboardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAdmin();
      router.push('/');
      router.refresh();
    });
  };

  const handleRefresh = () => {
    startTransition(() => {
      router.refresh();
    });
  };

  const filteredLeads = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.mobile.includes(searchQuery) ||
      lead.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.purpose.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-neutral-300 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-125 h-125 bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-900 pb-8 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-wider text-white">
                VISION<span className="text-blue-500">X</span>
              </span>
              <span className="px-2 py-0.5 rounded-md bg-blue-500/10 border border-blue-500/20 text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                ADMIN
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-white mt-2">Quote Leads</h1>
            <p className="text-xs text-neutral-500 mt-1">Manage and follow up on quote requests submitted by website visitors.</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={isPending}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-semibold text-neutral-300 hover:text-white hover:border-zinc-700 hover:bg-zinc-800 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isPending ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            <button
              onClick={handleLogout}
              disabled={isPending}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-950/20 border border-red-500/20 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/30 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="glass-panel border border-zinc-900 bg-zinc-950/20 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Total Leads</span>
              <p className="text-2xl font-bold text-white mt-0.5">{leads.length}</p>
            </div>
          </div>
          
          <div className="glass-panel border border-zinc-900 bg-zinc-950/20 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Database Status</span>
              <p className="text-xs font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Connected (Neon Postgres)
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search leads by name, mobile, address, or purpose..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={"w-full max-w-md px-4 py-3 rounded-xl bg-zinc-900/60 border text-sm text-white not-focus:border-zinc-800 hover:not-focus:border-zinc-700 " + "placeholder:text-zinc-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50"}
          />
        </div>

        {/* Leads Display */}
        {filteredLeads.length === 0 ? (
          <div className="glass-panel border border-zinc-900 bg-zinc-950/20 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
            <ClipboardList className="w-12 h-12 text-neutral-700 mb-4" />
            <h3 className="text-lg font-bold text-white mb-1">No Leads Found</h3>
            <p className="text-xs text-neutral-500 max-w-sm">
              {searchQuery ? "Try refining your search term." : "Quote submissions will appear here once users submit requests."}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/30">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-900 bg-zinc-900/40 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Mobile</th>
                      <th className="px-6 py-4">Address</th>
                      <th className="px-6 py-4">Purpose</th>
                      <th className="px-6 py-4">Submitted At</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900/60 text-sm">
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-zinc-900/20 transition-colors">
                        <td className="px-6 py-4 font-bold text-white whitespace-nowrap">{lead.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-neutral-400">
                          <a href={`mailto:${lead.email}`} className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                            <Mail className="w-3.5 h-3.5 text-zinc-500" />
                            {lead.email}
                          </a>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <a href={`tel:${lead.mobile}`} className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-zinc-500" />
                            {lead.mobile}
                          </a>
                        </td>
                        <td className="px-6 py-4 max-w-50 truncate" title={lead.address}>
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                            {lead.address}
                          </span>
                        </td>
                        <td className="px-6 py-4 max-w-75 whitespace-pre-wrap wrap-break-word">{lead.purpose}</td>
                        <td className="px-6 py-4 text-neutral-500 whitespace-nowrap">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-zinc-600" />
                            {new Date(lead.createdAt).toLocaleString('en-US', {
                              dateStyle: 'medium',
                              timeStyle: 'short',
                            })}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Stacked Card View */}
            <div className="md:hidden space-y-4">
              {filteredLeads.map((lead) => (
                <div key={lead.id} className="glass-panel border border-zinc-900 bg-zinc-950/30 rounded-2xl p-5 space-y-3">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-white">{lead.name}</h4>
                    <span className="text-[10px] text-neutral-600">
                      {new Date(lead.createdAt).toLocaleDateString('en-US', { dateStyle: 'short' })}
                    </span>
                  </div>
                  <div className="space-y-2 text-xs text-neutral-400 border-t border-zinc-900/60 pt-3">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-zinc-500" />
                      <a href={`mailto:${lead.email}`} className="hover:text-blue-400">{lead.email}</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-zinc-500" />
                      <a href={`tel:${lead.mobile}`} className="hover:text-blue-400">{lead.mobile}</a>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                      <span>{lead.address}</span>
                    </div>
                    <div className="bg-zinc-900/40 border border-zinc-900/60 rounded-xl p-3 mt-2 whitespace-pre-wrap wrap-break-word text-neutral-300">
                      <span className="block text-[9px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Purpose:</span>
                      {lead.purpose}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
export default AdminDashboard;
