'use client';

import React, { useState, useTransition, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogOut, RefreshCw, Mail, Phone, MapPin, ClipboardList, Database,
  LayoutDashboard, Bot, PhoneCall, Users, BarChart3, Settings, Play, Pause,
  Trash2, CheckCircle, PlayCircle, Info, ChevronRight, ChevronLeft,
  UserPlus, FileSpreadsheet, List, Shield, HelpCircle, AudioLines, Search, Filter,
  TrendingUp, Download, Eye, Clock, X, Star, Volume2, VolumeX
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  logoutAdmin, triggerOutboundCall, createBulkCampaign,
  updateCampaignStatus, updatePhoneNumberAttach, createCrmLead,
  triggerDirectCall
} from '@/app/actions/admin';

function getErrorMessage(err: unknown, fallback: string): string {
  return err instanceof Error ? err.message : fallback;
}

function filterVoiceCalls(
  voiceCalls: VoiceCall[],
  searchQuery: string,
  filterAgent: string,
  filterDirection: string,
  filterStatus: string,
  filterSentiment: string,
  activeTab: string
): VoiceCall[] {
  if (activeTab !== 'voice_calls' && activeTab !== 'voice_overview') return [];
  const q = searchQuery.toLowerCase();
  return voiceCalls.filter((call) => {
    const matchSearch =
      call.customerName?.toLowerCase().includes(q) ||
      call.phone.includes(searchQuery) ||
      call.omnidimCallId.toLowerCase().includes(q);

    const matchAgent = filterAgent === 'All' || call.agentId === filterAgent;
    const matchDir = filterDirection === 'All' || call.direction === filterDirection;
    const matchStatus = filterStatus === 'All' || call.status === filterStatus;
    const matchSentiment = filterSentiment === 'All' || call.sentiment === filterSentiment;

    return matchSearch && matchAgent && matchDir && matchStatus && matchSentiment;
  });
}

// ==========================================
// TYPE DEFINITIONS
// ==========================================

export interface QuoteLead {
  id: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  purpose: string;
  createdAt: Date | string;
}

export interface CrmLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  company?: string | null;
  requirement?: string | null;
  industry?: string | null;
  budget?: string | null;
  timeline?: string | null;
  preferredLanguage?: string | null;
  source?: string | null;
  leadStatus: string;
  leadTemperature: string;
  assignedTo?: string | null;
  notes?: string | null;
  lastCallId?: string | null;
  lastContactedAt?: Date | string | null;
  nextFollowUpAt?: Date | string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface VoiceCall {
  id: string;
  omnidimCallId: string;
  agentId: string;
  agentName: string;
  leadId?: string | null;
  customerName?: string | null;
  phone: string;
  email?: string | null;
  direction: string;
  status: string;
  channelType?: string | null;
  callDate: Date | string;
  startTime?: Date | string | null;
  endTime?: Date | string | null;
  durationSeconds?: number | null;
  language?: string | null;
  sentiment?: string | null;
  sentimentDetails?: string | null;
  summary?: string | null;
  transcript?: string | null;
  recordingUrl?: string | null;
  internalRecordingUrl?: string | null;
  recordingAvailableAt?: Date | string | null;
  cost?: number | null;
  costInr?: number | null;
  currency?: string | null;
  followUpRequired: boolean;
  followUpTime?: Date | string | null;
  rawPayload?: string | null;
}

export function getCallDuration(call: VoiceCall): number {
  try {
    if (call.rawPayload) {
      const parsed = typeof call.rawPayload === 'string' ? JSON.parse(call.rawPayload) : call.rawPayload;
      const minutes = Number(parsed.call_duration_in_minutes || 0);
      const remainingSeconds = Number(parsed.call_duration_in_seconds || parsed.duration || 0);
      if (minutes > 0) {
        return (minutes * 60) + remainingSeconds;
      }
    }
  } catch {}
  return call.durationSeconds || 0;
}

export function getCallCost(call: VoiceCall): number {
  try {
    if (call.cost && call.cost > 0) {
      return call.cost;
    }
    if (call.rawPayload) {
      const parsed = typeof call.rawPayload === 'string' ? JSON.parse(call.rawPayload) : call.rawPayload;
      const rawCost = parsed.call_cost || parsed.cost || parsed.callCost;
      if (rawCost !== undefined && rawCost !== null) {
        return Number(rawCost);
      }
    }
  } catch {}
  return call.cost || 0.0;
}

export function getCallCostInr(call: VoiceCall): number {
  try {
    if (call.costInr && call.costInr > 0) {
      return call.costInr;
    }
  } catch {}
  return getCallCost(call) * 83.5;
}

export interface Campaign {
  id: string;
  name: string;
  agentId: string;
  agentName: string;
  status: string;
  totalLeads: number;
  queued: number;
  calling: number;
  completed: number;
  failed: number;
  noAnswer: number;
  successRate: number;
  createdAt: Date | string;
}

export interface AdminAuditLog {
  id: string;
  action: string;
  adminUser: string;
  details?: string | null;
  createdAt: Date | string;
}

export interface OmniAgent {
  id: string;
  name: string;
  voice: string;
  language: string;
  status?: string;
  phone_number?: string;
  created_at?: string;
  total_calls?: number;
  last_call?: string;
  usage_cost?: number;
}

export interface OmniPhoneNumber {
  id: string;
  phone_number: string;
  status: string;
  agent_id?: string;
}

interface AdminDashboardProps {
  quoteLeads: QuoteLead[];
  crmLeads: CrmLead[];
  voiceCalls: VoiceCall[];
  campaigns: Campaign[];
  auditLogs: AdminAuditLog[];
  agents: OmniAgent[];
  phoneNumbers: OmniPhoneNumber[];
}

type TabType =
  | 'quote_leads'
  | 'voice_overview'
  | 'voice_agents'
  | 'voice_calls'
  | 'voice_leads'
  | 'voice_campaigns'
  | 'voice_numbers'
  | 'voice_audit'
  | 'voice_settings';

type AdminRole = 'SUPER_ADMIN' | 'ADMIN' | 'SALES' | 'VIEWER';

interface AudioPlayerProps {
  src: string;
}

export function AudioPlayer({ src }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const resetTimer = setTimeout(() => {
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
    }, 0);
    if (audioRef.current) {
      audioRef.current.load();
    }
    return () => clearTimeout(resetTimer);
  }, [src]);

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;
    setDuration(audioRef.current.duration);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const time = Number(e.target.value);
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const vol = Number(e.target.value);
    audioRef.current.volume = vol;
    setVolume(vol);
    setIsMuted(vol === 0);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.volume = volume;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex flex-col gap-3 shadow-inner">
      <audio
        ref={audioRef}
        src={src}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
      />
      
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Play/Pause Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePlayPause}
            className="p-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer focus:outline-none shadow-md shadow-blue-600/10"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
          </button>
          
          <span className="text-[10px] text-neutral-500 font-bold uppercase tracking-wider hidden sm:inline">
            {isPlaying ? 'Playing Audio' : 'Paused'}
          </span>
        </div>

        {/* Timeline Scrubber */}
        <div className="flex-1 w-full flex items-center gap-2 text-[10px] text-neutral-400 font-mono">
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="flex-1 h-1 rounded-full bg-zinc-800 accent-blue-500 cursor-pointer appearance-none outline-none"
            style={{
              background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(currentTime / (duration || 1)) * 100}%, #27272a ${(currentTime / (duration || 1)) * 100}%, #27272a 100%)`
            }}
          />
          <span>{formatTime(duration)}</span>
        </div>

        {/* Volume controls */}
        <div className="flex items-center gap-2">
          <button onClick={toggleMute} className="text-neutral-400 hover:text-white transition-colors cursor-pointer">
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-blue-400" />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-16 h-1 rounded-full bg-zinc-800 accent-neutral-400 cursor-pointer appearance-none outline-none"
            style={{
              background: `linear-gradient(to right, #a3a3a3 0%, #a3a3a3 ${(isMuted ? 0 : volume) * 100}%, #27272a ${(isMuted ? 0 : volume) * 100}%, #27272a 100%)`
            }}
          />
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard({
  quoteLeads,
  crmLeads,
  voiceCalls,
  campaigns,
  auditLogs,
  agents,
  phoneNumbers,
}: AdminDashboardProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Tab State
  const [activeTab, setActiveTab] = useState<TabType>('quote_leads');

  // Permission / Role State
  const [currentRole, setCurrentRole] = useState<AdminRole>('SUPER_ADMIN');

  // Search & Filtering State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAgent, setFilterAgent] = useState('All');
  const [filterDirection, setFilterDirection] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterSentiment, setFilterSentiment] = useState('All');
  const [filterLeadStatus, setFilterLeadStatus] = useState('All');

  // Modal / Detail States
  const [selectedCall, setSelectedCall] = useState<VoiceCall | null>(null);
  const [selectedLead, setSelectedLead] = useState<CrmLead | null>(null);
  const [confirmCallLead, setConfirmCallLead] = useState<CrmLead | null>(null);
  const [confirmCallAgentId, setConfirmCallAgentId] = useState(agents[0]?.id || '');
  const [confirmCallReason, setConfirmCallReason] = useState('');
  const [newLeadModal, setNewLeadModal] = useState(false);
  const [newCampaignModal, setNewCampaignModal] = useState(false);

  // Direct dial modal states
  const [directDialModal, setDirectDialModal] = useState(false);
  const [directDialPhone, setDirectDialPhone] = useState('');
  const [directDialName, setDirectDialName] = useState('');
  const [directDialReason, setDirectDialReason] = useState('');
  const [directDialAgentId, setDirectDialAgentId] = useState(agents[0]?.id || '');

  // New Lead Form State
  const [leadForm, setLeadForm] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    requirement: '',
    preferredLanguage: 'English',
  });

  // New Campaign Form State
  const [campaignForm, setCampaignForm] = useState({
    name: '',
    agentId: '',
    selectedLeadIds: [] as string[],
    csvFile: null as File | null,
    csvLeads: [] as Array<{ name: string; phone: string; email: string }>,
  });

  const [campaignUploadError, setCampaignUploadError] = useState('');

  // UI Toast state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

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
      showToast('Dashboard refreshed successfully', 'success');
    });
  };

  const handleSyncLogs = async () => {
    if (currentRole === 'VIEWER') {
      showToast('Permission Denied: Viewer role is read-only', 'error');
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch('/api/admin/voice-ai/sync', { method: 'POST' });
        if (!response.ok) throw new Error('Sync failed.');
        const result = await response.json();
        showToast(`Sync complete! Processed: ${result.processed}, Added: ${result.created}, Updated: ${result.updated}`, 'success');
        router.refresh();
      } catch {
        showToast('Failed to reconcile call logs.', 'error');
      }
    });
  };

  const handleDownloadCSV = () => {
    try {
      const headers = [
        "Call Date",
        "Bot Name",
        "From Number",
        "To Number",
        "Call Type",
        "Status",
        "Ended By",
        "Cost (USD)",
        "Cost (INR)",
        "Call Duration (Minutes)",
        "Call Duration (Seconds)",
        "Call Direction",
        "Recording URL"
      ];

      const rows = filteredCalls.map(call => {
        let formattedDate = '';
        try {
          const d = new Date(call.callDate);
          const mm = (d.getMonth() + 1).toString().padStart(2, '0');
          const dd = d.getDate().toString().padStart(2, '0');
          const yyyy = d.getFullYear();
          const hh = d.getHours().toString().padStart(2, '0');
          const min = d.getMinutes().toString().padStart(2, '0');
          const ss = d.getSeconds().toString().padStart(2, '0');
          formattedDate = `${mm}/${dd}/${yyyy} ${hh}:${min}:${ss}`;
        } catch {
          formattedDate = String(call.callDate);
        }

        const duration = getCallDuration(call);
        const durationMinutes = Math.floor(duration / 60).toFixed(1);
        const durationSeconds = (duration % 60).toFixed(1);

        let endedBy = 'user';
        try {
          if (call.rawPayload) {
            const parsed = JSON.parse(call.rawPayload);
            if (parsed.hangup_source === 'bot' || parsed.hangup_source === 'agent' || parsed.hangup_source === 'AI Agent') {
              endedBy = 'bot';
            } else if (parsed.hangup_source === 'system') {
              endedBy = 'system';
            } else if (parsed.hangup_source === 'timeout') {
              endedBy = 'timeout';
            }
          }
        } catch {}

        const fromNum = call.direction === 'OUTBOUND' ? '+918045440299' : call.phone;
        const toNum = call.direction === 'INBOUND' ? '+918045440299' : call.phone;

        return [
          formattedDate,
          call.agentName,
          fromNum,
          toNum,
          call.channelType === 'web' ? 'Web Call' : 'Call',
          call.status.toLowerCase(),
          endedBy,
          getCallCost(call).toString(),
          getCallCostInr(call).toFixed(2),
          durationMinutes,
          durationSeconds,
          call.direction.toLowerCase(),
          call.recordingUrl || ''
        ];
      });

      const csvContent = [
        headers.map(h => `"${h}"`).join(","),
        ...rows.map(row => row.map(val => `"${val.replace(/"/g, '""')}"`).join(","))
      ].join("\n");

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const timestamp = new Date().toISOString().replace(/T/, '_').replace(/\..+/, '').replace(/-/g, '').replace(/:/g, '');
      link.setAttribute("href", url);
      link.setAttribute("download", `call_logs_${timestamp}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('CSV downloaded successfully', 'success');
    } catch {
      showToast('Failed to generate CSV export', 'error');
    }
  };

  // ==========================================
  // CRM OPERATIONS
  // ==========================================

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentRole === 'VIEWER') {
      showToast('Permission Denied: Viewer cannot create leads.', 'error');
      return;
    }

    try {
      await createCrmLead(leadForm);
      showToast('CRM Lead successfully added.', 'success');
      setNewLeadModal(false);
      setLeadForm({ name: '', phone: '', email: '', company: '', requirement: '', preferredLanguage: 'English' });
      router.refresh();
    } catch (err: unknown) {
      showToast(getErrorMessage(err, 'Failed to create lead'), 'error');
    }
  };

  const handleTriggerCallDispatch = async () => {
    if (!confirmCallLead) return;
    if (currentRole === 'VIEWER' || currentRole === 'SALES') {
      showToast('Permission Denied: Unauthorized to trigger outbound calls.', 'error');
      return;
    }
    if (!confirmCallAgentId) {
      showToast('Please select a Voice AI Agent.', 'error');
      return;
    }

    const leadName = confirmCallLead.name;

    try {
      showToast(`Initiating call to ${leadName}...`, 'info');
      await triggerOutboundCall(confirmCallAgentId, confirmCallLead.id, confirmCallReason);
      showToast(`Outbound call dispatched successfully to ${leadName}!`, 'success');
      setConfirmCallLead(null);
      setConfirmCallReason('');
      router.refresh();
    } catch (err: unknown) {
      showToast(getErrorMessage(err, 'Call dispatch failed.'), 'error');
    }
  };

  const handleDirectCallDispatch = async () => {
    if (!directDialPhone) {
      showToast('Please enter a phone number.', 'error');
      return;
    }
    if (currentRole === 'VIEWER' || currentRole === 'SALES') {
      showToast('Permission Denied: Unauthorized to trigger outbound calls.', 'error');
      return;
    }
    if (!directDialAgentId) {
      showToast('Please select a Voice AI Agent.', 'error');
      return;
    }

    try {
      showToast(`Initiating direct call to ${directDialPhone}...`, 'info');
      await triggerDirectCall(directDialAgentId, directDialName, directDialPhone, directDialReason);
      showToast(`Outbound direct call successfully dispatched!`, 'success');
      setDirectDialModal(false);
      setDirectDialPhone('');
      setDirectDialName('');
      setDirectDialReason('');
      router.refresh();
    } catch (err: unknown) {
      showToast(getErrorMessage(err, 'Direct call dispatch failed.'), 'error');
    }
  };

  // ==========================================
  // CAMPAIGN OPERATIONS
  // ==========================================

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCampaignForm((prev) => ({ ...prev, csvFile: file }));
    setCampaignUploadError('');

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string;
        const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
        if (lines.length < 2) {
          throw new Error('CSV is empty or missing headers.');
        }

        const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
        const nameIdx = headers.indexOf('name');
        const phoneIdx = headers.indexOf('phone');
        const emailIdx = headers.indexOf('email');

        if (nameIdx === -1 || phoneIdx === -1) {
          throw new Error('CSV must contain "name" and "phone" headers.');
        }

        const parsedLeads = lines.slice(1).map((line, lineIdx) => {
          const cols = line.split(',').map((c) => c.trim());
          if (!cols[nameIdx] || !cols[phoneIdx]) {
            throw new Error(`Row ${lineIdx + 2} has missing name or phone column.`);
          }
          return {
            name: cols[nameIdx],
            phone: cols[phoneIdx],
            email: emailIdx !== -1 ? cols[emailIdx] : '',
          };
        });

        setCampaignForm((prev) => ({ ...prev, csvLeads: parsedLeads }));
        showToast(`Successfully parsed ${parsedLeads.length} leads from CSV!`, 'success');
      } catch (err: unknown) {
        setCampaignUploadError(getErrorMessage(err, 'Failed to parse CSV file.'));
        setCampaignForm((prev) => ({ ...prev, csvFile: null, csvLeads: [] }));
      }
    };
    reader.readAsText(file);
  };

  const handleCreateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentRole === 'VIEWER' || currentRole === 'SALES') {
      showToast('Permission Denied: Unauthorized to manage campaigns.', 'error');
      return;
    }

    if (!campaignForm.name || !campaignForm.agentId) {
      showToast('Name and Agent are required.', 'error');
      return;
    }

    try {
      let finalLeadIds: string[] = [];

      // 1. If CSV uploaded, create leads first
      if (campaignForm.csvLeads.length > 0) {
        showToast('Saving CSV leads to CRM...', 'info');
        for (const cl of campaignForm.csvLeads) {
          const res = await createCrmLead(cl);
          if (res.leadId) finalLeadIds.push(res.leadId);
        }
      } else {
        finalLeadIds = campaignForm.selectedLeadIds;
      }

      if (finalLeadIds.length === 0) {
        showToast('Please select leads or upload a CSV.', 'error');
        return;
      }

      // 2. Create campaign
      await createBulkCampaign(campaignForm.name, campaignForm.agentId, finalLeadIds);
      showToast(`Campaign "${campaignForm.name}" created successfully!`, 'success');
      setNewCampaignModal(false);
      setCampaignForm({ name: '', agentId: '', selectedLeadIds: [], csvFile: null, csvLeads: [] });
      router.refresh();
    } catch (err: unknown) {
      showToast(getErrorMessage(err, 'Failed to build campaign.'), 'error');
    }
  };

  const handleCampaignAction = async (campaignId: string, action: 'RUNNING' | 'PAUSED' | 'CANCELLED') => {
    if (currentRole === 'VIEWER' || currentRole === 'SALES') {
      showToast('Permission Denied: Unauthorized to manage campaigns.', 'error');
      return;
    }

    try {
      await updateCampaignStatus(campaignId, action);
      showToast(`Campaign status updated to ${action.toLowerCase()}`, 'success');
      router.refresh();
    } catch (err: unknown) {
      showToast(getErrorMessage(err, 'Failed to update campaign status.'), 'error');
    }
  };

  // ==========================================
  // PHONE NUMBER MAPPING
  // ==========================================

  const handleAttachNumber = async (numberId: string, agentId: string) => {
    if (currentRole !== 'SUPER_ADMIN') {
      showToast('Permission Denied: Only Super Admin can map phone numbers.', 'error');
      return;
    }

    try {
      await updatePhoneNumberAttach(numberId, agentId || null);
      showToast(`Phone number configurations updated successfully.`, 'success');
      router.refresh();
    } catch (err: unknown) {
      showToast(getErrorMessage(err, 'Configuration failed'), 'error');
    }
  };

  // ==========================================
  // FILTERS & SEARCH PROCESSORS
  // ==========================================

  const filteredQuoteLeads = useMemo(() => {
    if (activeTab !== 'quote_leads') return [];
    return quoteLeads.filter(
      (lead) =>
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.mobile.includes(searchQuery) ||
        lead.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.purpose.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [quoteLeads, searchQuery, activeTab]);

  const filteredCrmLeads = useMemo(() => {
    if (activeTab !== 'voice_leads') return [];
    return crmLeads.filter((lead) => {
      const matchSearch =
        lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        lead.phone.includes(searchQuery) ||
        (lead.email || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (lead.company || '').toLowerCase().includes(searchQuery.toLowerCase());
      const matchStatus = filterLeadStatus === 'All' || lead.leadStatus === filterLeadStatus;
      const matchTemp = filterSentiment === 'All' || lead.leadTemperature === filterSentiment; // Overload sentiment filter for Temperature in Leads list
      return matchSearch && matchStatus && matchTemp;
    });
  }, [crmLeads, searchQuery, filterLeadStatus, filterSentiment, activeTab]);

  const filteredCalls = filterVoiceCalls(
    voiceCalls,
    searchQuery,
    filterAgent,
    filterDirection,
    filterStatus,
    filterSentiment,
    activeTab
  );

  // ==========================================
  // ANALYTICS & STATS ENGINE
  // ==========================================

  const overviewStats = useMemo(() => {
    const total = voiceCalls.length;
    const answered = voiceCalls.filter((c) => c.status === 'COMPLETED').length;
    const missed = voiceCalls.filter((c) => c.status === 'NO ANSWER').length;
    const busy = voiceCalls.filter((c) => c.status === 'BUSY').length;
    const failed = voiceCalls.filter((c) => ['FAILED', 'BUSY'].includes(c.status)).length;
    const inbound = voiceCalls.filter((c) => c.direction === 'INBOUND').length;
    const outbound = voiceCalls.filter((c) => c.direction === 'OUTBOUND').length;

    const totalDuration = voiceCalls.reduce((acc, c) => acc + (c.durationSeconds || 0), 0);
    const avgDuration = total > 0 ? Math.round(totalDuration / total) : 0;
    const totalCost = voiceCalls.reduce((acc, c) => acc + (c.cost || 0), 0);

    const crmLeadsCount = crmLeads.length;
    const hotLeads = crmLeads.filter((l) => l.leadTemperature === 'HOT').length;
    const warmLeads = crmLeads.filter((l) => l.leadTemperature === 'WARM').length;
    const coldLeads = crmLeads.filter((l) => l.leadTemperature === 'COLD').length;
    const followUps = crmLeads.filter((l) => l.leadStatus === 'FOLLOW_UP').length;
    const converted = crmLeads.filter((l) => l.leadStatus === 'CONVERTED').length;

    const conversionRate = crmLeadsCount > 0 ? Math.round((converted / crmLeadsCount) * 100) : 0;

    return {
      total,
      answered,
      missed,
      failed,
      busy,
      inbound,
      outbound,
      totalDurationMinutes: Math.round(totalDuration / 60),
      avgDurationSeconds: avgDuration,
      crmLeadsCount,
      hotLeads,
      warmLeads,
      coldLeads,
      followUps,
      conversionRate,
      totalCost: totalCost.toFixed(2),
      estMonthlyUsage: (totalCost * 30).toFixed(2),
    };
  }, [voiceCalls, crmLeads]);

  // Lead Timeline compiler
  const compiledLeadTimeline = useMemo(() => {
    if (!selectedLead) return [];
    const timelineEvents = [];

    // 1. Creation Event
    timelineEvents.push({
      title: 'Lead Created',
      description: `Lead added to CRM database via ${selectedLead.source || 'WEBSITE'}.`,
      date: new Date(selectedLead.createdAt).toLocaleString(),
      type: 'creation',
    });

    // 2. Call history events
    const leadCalls = voiceCalls.filter((c) => c.leadId === selectedLead.id);
    leadCalls.forEach((call) => {
      timelineEvents.push({
        title: `${call.direction} Call: ${call.status}`,
        description: `Agent: ${call.agentName}. Duration: ${call.durationSeconds}s. Sentiment: ${call.sentiment || 'NEUTRAL'}. ${call.summary ? `Summary: ${call.summary}` : ''}`,
        date: new Date(call.callDate).toLocaleString(),
        type: 'call',
        call: call,
      });

      if (call.followUpRequired && call.followUpTime) {
        timelineEvents.push({
          title: 'Follow-up Scheduled',
          description: `Follow-up flagged by AI Voice Assistant.`,
          date: new Date(call.followUpTime).toLocaleString(),
          type: 'follow_up',
        });
      }
    });

    // Sort timeline oldest to newest
    return timelineEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [selectedLead, voiceCalls]);

  // Helper to render role description badge
  const renderRoleBadge = () => {
    const colors = {
      SUPER_ADMIN: 'bg-red-500/10 border-red-500/30 text-red-400',
      ADMIN: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
      SALES: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
      VIEWER: 'bg-zinc-500/10 border-zinc-550 text-neutral-400',
    };
    return (
      <span className={`px-2 py-0.5 rounded-md border text-[9px] font-bold uppercase tracking-widest ${colors[currentRole]}`}>
        {currentRole.replace('_', ' ')}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-black text-neutral-300 relative overflow-hidden flex">
      {/* Background decoration glows */}
      <div className="absolute top-0 right-0 w-100 h-100 bg-[#172600]/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-100 h-100 bg-[#B6FF00]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* 1. SIDEBAR NAVIGATION */}
      <aside className={`${sidebarCollapsed ? 'w-20' : 'w-64'} border-r border-zinc-900 bg-zinc-950/60 backdrop-blur-xl flex flex-col justify-between shrink-0 z-20 transition-all duration-300`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            {!sidebarCollapsed ? (
              <div className="flex items-center gap-2">
                <span className="text-lg font-extrabold tracking-wider text-white">
                  TECHIE<span className="text-[#B6FF00]">GUYS</span>
                </span>
                <span className="px-1.5 py-0.5 rounded-md bg-[#172600] border border-[#B6FF00]/30 text-[9px] font-extrabold text-[#B6FF00] font-sans">
                  CRM
                </span>
              </div>
            ) : (
              <span className="text-lg font-extrabold text-[#B6FF00] mx-auto font-sans">TG</span>
            )}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className={`p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-neutral-400 hover:text-white transition-colors cursor-pointer ${sidebarCollapsed ? 'mx-auto mt-2' : 'ml-auto'}`}
              title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
            >
              {sidebarCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* User Profile / Role info */}
          {!sidebarCollapsed ? (
            <div className="flex flex-col gap-1 border-b border-zinc-900 pb-5 mb-5">
              <span className="text-xs font-bold text-white">Welcome, Admin</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                {renderRoleBadge()}
              </div>
            </div>
          ) : (
            <div className="border-b border-zinc-900 pb-5 mb-5 flex justify-center">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            </div>
          )}

          {/* Nav Items */}
          <nav className="space-y-1">
            {!sidebarCollapsed && (
              <span className="block text-[9px] font-bold uppercase tracking-wider text-neutral-600 mb-2">Website Leads</span>
            )}
            <button
              onClick={() => { setActiveTab('quote_leads'); setSearchQuery(''); }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                sidebarCollapsed ? 'justify-center' : ''
              } ${
                activeTab === 'quote_leads'
                  ? 'bg-zinc-900 border-l-2 border-blue-500 text-white'
                  : 'text-neutral-500 hover:text-white hover:bg-zinc-900/40'
              }`}
              title={sidebarCollapsed ? "Quote Leads" : undefined}
            >
              <ClipboardList className="w-4 h-4 shrink-0" />
              {!sidebarCollapsed && <span>Quote Leads</span>}
              {!sidebarCollapsed && quoteLeads.length > 0 && (
                <span className="ml-auto px-1.5 py-0.5 rounded-full bg-zinc-900 text-[10px] font-bold border border-zinc-800 text-neutral-400">
                  {quoteLeads.length}
                </span>
              )}
            </button>

            <div className="pt-4 space-y-1">
              {!sidebarCollapsed && (
                <span className="block text-[9px] font-bold uppercase tracking-wider text-neutral-600 mb-2">Voice AI CRM</span>
              )}
              
              <button
                onClick={() => { setActiveTab('voice_overview'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  sidebarCollapsed ? 'justify-center' : ''
                } ${
                  activeTab === 'voice_overview'
                    ? 'bg-zinc-900 border-l-2 border-blue-500 text-white'
                    : 'text-neutral-500 hover:text-white hover:bg-zinc-900/40'
                }`}
                title={sidebarCollapsed ? "Overview" : undefined}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Overview</span>}
              </button>

              <button
                onClick={() => { setActiveTab('voice_agents'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  sidebarCollapsed ? 'justify-center' : ''
                } ${
                  activeTab === 'voice_agents'
                    ? 'bg-zinc-900 border-l-2 border-blue-500 text-white'
                    : 'text-neutral-500 hover:text-white hover:bg-zinc-900/40'
                }`}
                title={sidebarCollapsed ? "Agents" : undefined}
              >
                <Bot className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Agents</span>}
                {!sidebarCollapsed && agents.length > 0 && (
                  <span className="ml-auto px-1.5 py-0.5 rounded-full bg-zinc-905 text-[10px] text-zinc-500">{agents.length}</span>
                )}
              </button>

              <button
                onClick={() => { setActiveTab('voice_calls'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  sidebarCollapsed ? 'justify-center' : ''
                } ${
                  activeTab === 'voice_calls'
                    ? 'bg-zinc-900 border-l-2 border-blue-500 text-white'
                    : 'text-neutral-500 hover:text-white hover:bg-zinc-900/40'
                }`}
                title={sidebarCollapsed ? "Call Logs" : undefined}
              >
                <AudioLines className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Call Logs</span>}
              </button>

              <button
                onClick={() => { setActiveTab('voice_leads'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  sidebarCollapsed ? 'justify-center' : ''
                } ${
                  activeTab === 'voice_leads'
                    ? 'bg-zinc-900 border-l-2 border-blue-500 text-white'
                    : 'text-neutral-500 hover:text-white hover:bg-zinc-900/40'
                }`}
                title={sidebarCollapsed ? "CRM Leads" : undefined}
              >
                <Users className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>CRM Leads</span>}
              </button>

              <button
                onClick={() => { setActiveTab('voice_campaigns'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  sidebarCollapsed ? 'justify-center' : ''
                } ${
                  activeTab === 'voice_campaigns'
                    ? 'bg-zinc-900 border-l-2 border-blue-500 text-white'
                    : 'text-neutral-500 hover:text-white hover:bg-zinc-900/40'
                }`}
                title={sidebarCollapsed ? "Campaigns" : undefined}
              >
                <FileSpreadsheet className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Campaigns</span>}
              </button>

              <button
                onClick={() => { setActiveTab('voice_numbers'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  sidebarCollapsed ? 'justify-center' : ''
                } ${
                  activeTab === 'voice_numbers'
                    ? 'bg-zinc-900 border-l-2 border-blue-500 text-white'
                    : 'text-neutral-500 hover:text-white hover:bg-zinc-900/40'
                }`}
                title={sidebarCollapsed ? "Phone Numbers" : undefined}
              >
                <PhoneCall className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Phone Numbers</span>}
              </button>

              <button
                onClick={() => { setActiveTab('voice_audit'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  sidebarCollapsed ? 'justify-center' : ''
                } ${
                  activeTab === 'voice_audit'
                    ? 'bg-zinc-900 border-l-2 border-blue-500 text-white'
                    : 'text-neutral-500 hover:text-white hover:bg-zinc-900/40'
                }`}
                title={sidebarCollapsed ? "Audit Logs" : undefined}
              >
                <Shield className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Audit Logs</span>}
              </button>

              <button
                onClick={() => { setActiveTab('voice_settings'); setSearchQuery(''); }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  sidebarCollapsed ? 'justify-center' : ''
                } ${
                  activeTab === 'voice_settings'
                    ? 'bg-zinc-900 border-l-2 border-blue-500 text-white'
                    : 'text-neutral-500 hover:text-white hover:bg-zinc-900/40'
                }`}
                title={sidebarCollapsed ? "Settings" : undefined}
              >
                <Settings className="w-4 h-4 shrink-0" />
                {!sidebarCollapsed && <span>Settings</span>}
              </button>
            </div>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className={`p-4 border-t border-zinc-900 bg-zinc-950 flex flex-col gap-3 ${sidebarCollapsed ? 'items-center' : ''}`}>
          <button
            onClick={handleRefresh}
            disabled={isPending}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-neutral-300 hover:text-white transition-colors cursor-pointer ${
              sidebarCollapsed ? 'p-2.5 w-10 h-10' : 'w-full px-4 py-2.5 text-xs font-semibold'
            }`}
            title="Refresh Page"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isPending ? 'animate-spin' : ''}`} />
            {!sidebarCollapsed && <span>Refresh Page</span>}
          </button>
          
          <button
            onClick={handleLogout}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 hover:text-red-300 hover:bg-red-950/30 transition-colors cursor-pointer ${
              sidebarCollapsed ? 'p-2.5 w-10 h-10' : 'w-full px-4 py-2.5 text-xs font-semibold'
            }`}
            title="Logout"
          >
            <LogOut className="w-3.5 h-3.5" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* 2. MAIN CONTENT VIEWPORT */}
      <main className="flex-1 flex flex-col z-10 overflow-y-auto max-h-screen relative">
        
        {/* Toast Alert */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -20, x: '-50%' }}
              animate={{ opacity: 1, y: 20, x: '-50%' }}
              exit={{ opacity: 0, y: -20, x: '-50%' }}
              className={`absolute top-0 left-1/2 z-55 px-5 py-3 rounded-2xl border text-xs font-semibold flex items-center gap-2 shadow-2xl backdrop-blur-xl ${
                toast.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                toast.type === 'error' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                'bg-blue-500/10 border-blue-500/20 text-blue-400'
              }`}
            >
              <Info className="w-4 h-4 shrink-0" />
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Toolbar Header */}
        <header className="px-8 py-5 border-b border-zinc-900 bg-zinc-950/20 backdrop-blur-md flex items-center justify-between sticky top-0 z-15 shrink-0">
          <div>
            <h2 className="text-lg font-bold text-white capitalize">
              {activeTab.replace('voice_', 'Voice ').replace('_', ' ')}
            </h2>
            <p className="text-[10px] text-neutral-500 mt-0.5">Techie Guys Technical Lead Platform</p>
          </div>

          <div className="flex items-center gap-3">
            {activeTab.startsWith('voice_') && (
              <>
                <button
                  onClick={() => {
                    if (currentRole === 'VIEWER' || currentRole === 'SALES') {
                      showToast('Permission Denied: Unauthorized to make calls.', 'error');
                    } else {
                      setDirectDialModal(true);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-bold text-neutral-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-blue-500" />
                  <span>Dial Number</span>
                </button>

                <button
                  onClick={handleSyncLogs}
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/10 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isPending ? 'animate-spin' : ''}`} />
                  <span>Sync Call Logs</span>
                </button>

                <button
                  onClick={handleDownloadCSV}
                  className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-bold text-neutral-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Download CSV</span>
                </button>
              </>
            )}
            
            <div className="flex items-center gap-1.5 border border-zinc-800 bg-zinc-900/40 rounded-xl px-3 py-1.5">
              <Database className="w-3.5 h-3.5 text-emerald-400 animate-pulse shrink-0" />
              <span className="text-[10px] font-bold text-emerald-400 tracking-wider">POSTGRES</span>
            </div>
          </div>
        </header>

        {/* Tab-driven Content Section */}
        <div className="p-8 flex-1">
          {/* ========================================================================= */}
          {/* LEGACY QUOTE LEADS VIEW */}
          {/* ========================================================================= */}
          {activeTab === 'quote_leads' && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass-panel rounded-2xl p-5 border border-zinc-900 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <ClipboardList className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Total Submissions</span>
                    <p className="text-2xl font-bold text-white mt-0.5">{quoteLeads.length}</p>
                  </div>
                </div>
                
                <div className="glass-panel rounded-2xl p-5 border border-zinc-900 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Database Connection</span>
                    <p className="text-xs font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Online (Neon PostgreSQL)
                    </p>
                  </div>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative max-w-md">
                <input
                  type="text"
                  placeholder="Search quote submissions by name, email, purpose..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl admin-input text-sm"
                />
                <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-3.5" />
              </div>

              {/* Table */}
              {filteredQuoteLeads.length === 0 ? (
                <div className="glass-panel rounded-2xl p-12 border border-zinc-900 text-center flex flex-col items-center justify-center">
                  <ClipboardList className="w-12 h-12 text-zinc-700 mb-4" />
                  <h3 className="text-base font-bold text-white mb-1">No Legacy Leads Found</h3>
                  <p className="text-xs text-neutral-500 max-w-sm">
                    {searchQuery ? "Try refining your search terms." : "Quote requests from website visitors will appear here."}
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/20">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-900 bg-zinc-900/40 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                          <th className="px-6 py-4">Name</th>
                          <th className="px-6 py-4">Email</th>
                          <th className="px-6 py-4">Mobile</th>
                          <th className="px-6 py-4">Location</th>
                          <th className="px-6 py-4">Project Purpose</th>
                          <th className="px-6 py-4">Submitted At</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-905 text-xs text-neutral-300">
                        {filteredQuoteLeads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-zinc-900/20 transition-colors">
                            <td className="px-6 py-4 font-bold text-white whitespace-nowrap">{lead.name}</td>
                            <td className="px-6 py-4 text-neutral-400">
                              <a href={`mailto:${lead.email}`} className="hover:text-blue-400 transition-colors flex items-center gap-1">
                                <Mail className="w-3 h-3 text-zinc-500" />
                                {lead.email}
                              </a>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-neutral-400">
                              <a href={`tel:${lead.mobile}`} className="hover:text-blue-400 transition-colors flex items-center gap-1">
                                <Phone className="w-3 h-3 text-zinc-500" />
                                {lead.mobile}
                              </a>
                            </td>
                            <td className="px-6 py-4 max-w-40 truncate" title={lead.address}>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-zinc-500 shrink-0" />
                                {lead.address}
                              </span>
                            </td>
                            <td className="px-6 py-4 max-w-72 wrap-break-word whitespace-pre-wrap">{lead.purpose}</td>
                            <td className="px-6 py-4 text-neutral-500 whitespace-nowrap">
                              {new Date(lead.createdAt).toLocaleString('en-US', {
                                dateStyle: 'medium',
                                timeStyle: 'short',
                              })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* VOICE AI OVERVIEW DASHBOARD */}
          {/* ========================================================================= */}
          {activeTab === 'voice_overview' && (
            <div className="space-y-8">
              {/* Overview Metrics Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="glass-panel border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Total Calls</span>
                  <div className="flex items-baseline justify-between mt-2">
                    <p className="text-2xl font-extrabold text-white">{overviewStats.total}</p>
                    <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md font-bold flex items-center gap-0.5">
                      <TrendingUp className="w-2.5 h-2.5" /> +100%
                    </span>
                  </div>
                </div>
                
                <div className="glass-panel border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">AI Call Duration</span>
                  <div className="flex items-baseline justify-between mt-2">
                    <p className="text-2xl font-extrabold text-white">{overviewStats.totalDurationMinutes} <span className="text-xs font-semibold text-neutral-500">mins</span></p>
                    <span className="text-[9px] text-zinc-500 font-semibold">Avg: {overviewStats.avgDurationSeconds}s</span>
                  </div>
                </div>

                <div className="glass-panel border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">CRM Leads</span>
                  <div className="flex items-baseline justify-between mt-2">
                    <p className="text-2xl font-extrabold text-white">{overviewStats.crmLeadsCount}</p>
                    <span className="text-[9px] text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded-md font-bold">
                      Conversion: {overviewStats.conversionRate}%
                    </span>
                  </div>
                </div>

                <div className="glass-panel border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between">
                  <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">AI Service Cost</span>
                  <div className="flex items-baseline justify-between mt-2">
                    <p className="text-2xl font-extrabold text-white">${overviewStats.totalCost}</p>
                    <span className="text-[8px] text-neutral-500 uppercase font-bold">Monthly Est: ${overviewStats.estMonthlyUsage}</span>
                  </div>
                </div>
              </div>

              {/* Call Outcomes & Lead distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* 1. Call status visualizer */}
                <div className="glass-panel border border-zinc-900 rounded-2xl p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <AudioLines className="w-4 h-4 text-blue-400" /> Call Outcome Distribution
                  </h3>
                  <div className="space-y-3 pt-2">
                    {[
                      { label: 'Answered (Completed)', count: overviewStats.answered, color: 'bg-emerald-500' },
                      { label: 'Missed (No Answer)', count: overviewStats.missed, color: 'bg-zinc-600' },
                      { label: 'Busy Line', count: overviewStats.busy, color: 'bg-amber-500' },
                      { label: 'Failed Connection', count: overviewStats.failed, color: 'bg-red-500' },
                    ].map((item, idx) => {
                      const percentage = overviewStats.total > 0 ? Math.round((item.count / overviewStats.total) * 100) : 0;
                      return (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold text-neutral-400">
                            <span>{item.label}</span>
                            <span>{item.count} ({percentage}%)</span>
                          </div>
                          <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              className={`h-full ${item.color}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. CRM Lead Temperatue */}
                <div className="glass-panel border border-zinc-900 rounded-2xl p-6 space-y-4">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-purple-400" /> CRM Lead Temperature Distribution
                  </h3>
                  <div className="space-y-3 pt-2">
                    {[
                      { label: '🔥 Hot Leads', count: overviewStats.hotLeads, color: 'bg-red-500' },
                      { label: '⚡ Warm Leads', count: overviewStats.warmLeads, color: 'bg-amber-500' },
                      { label: '❄️ Cold Leads', count: overviewStats.coldLeads, color: 'bg-blue-500' },
                    ].map((item, idx) => {
                      const percentage = overviewStats.crmLeadsCount > 0 ? Math.round((item.count / overviewStats.crmLeadsCount) * 100) : 0;
                      return (
                        <div key={idx} className="space-y-1.5">
                          <div className="flex justify-between text-xs font-semibold text-neutral-400">
                            <span>{item.label}</span>
                            <span>{item.count} ({percentage}%)</span>
                          </div>
                          <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              className={`h-full ${item.color}`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Inbound vs Outbound charts using custom responsive SVG */}
              <div className="glass-panel border border-zinc-900 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-blue-400" /> Call Activity Volume (Inbound vs Outbound)
                  </h3>
                  <div className="flex gap-4 text-xs font-semibold text-neutral-500">
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Outbound</span>
                    <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Inbound</span>
                  </div>
                </div>

                <div className="h-64 w-full flex items-end gap-1.5 pt-6 border-b border-zinc-900 border-l px-2">
                  {/* Visual columns of call logs over time or simple aggregated days */}
                  {voiceCalls.length === 0 ? (
                    <div className="w-full h-full flex items-center justify-center text-xs text-neutral-600">
                      No call records available. Trigger calls to populate this timeline.
                    </div>
                  ) : (
                    // Split logs into 7 buckets (latest 7 calls or dates)
                    Array.from({ length: 7 }).map((_, idx) => {
                      const bucketIndex = 6 - idx;
                      const call = voiceCalls[bucketIndex];
                      if (!call) return null;
                      const durationHeight = Math.min(100, Math.max(10, (call.durationSeconds || 10) / 3));

                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center group relative h-full justify-end">
                          {/* Tooltip */}
                          <div className="absolute bottom-full mb-2 hidden group-hover:block bg-zinc-950 border border-zinc-800 rounded-xl p-2 z-10 text-[10px] text-neutral-300 w-36 text-center">
                            <span className="font-bold text-white">{call.customerName || 'Call'}</span>
                            <span className="block text-neutral-500 mt-0.5">{call.status} ({call.durationSeconds}s)</span>
                          </div>
                          
                          <div className="w-full max-w-8 flex gap-1 items-end h-full">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${durationHeight}%` }}
                              className={`w-full rounded-t-sm ${call.direction === 'OUTBOUND' ? 'bg-blue-600' : 'bg-purple-600'}`}
                            />
                          </div>
                          <span className="text-[8px] text-zinc-600 mt-2 whitespace-nowrap truncate max-w-10">
                            {new Date(call.callDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VOICE AGENTS VIEW */}
          {/* ========================================================================= */}
          {activeTab === 'voice_agents' && (
            <div className="space-y-6">
              {agents.length === 0 ? (
                <div className="glass-panel border border-zinc-900 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                  <Bot className="w-12 h-12 text-zinc-700 mb-4" />
                  <h3 className="text-base font-bold text-white mb-1">No Active Agents Found</h3>
                  <p className="text-xs text-neutral-500 max-w-sm">
                    No voice agents are currently active on your OmniDimension account. Create them in your OmniDimension dashboard.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {agents.map((agent) => (
                    <div key={agent.id} className="glass-panel border border-zinc-900 rounded-2xl p-6 flex flex-col justify-between hover:border-zinc-800 transition-colors">
                      <div className="space-y-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-extrabold text-white">{agent.name}</h4>
                            <span className="text-[9px] text-zinc-500 font-mono select-all">{agent.id}</span>
                          </div>
                          <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-[9px] font-bold text-emerald-400 uppercase tracking-widest">
                            {agent.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-xs border-t border-zinc-900/60 pt-4">
                          <div>
                            <span className="block text-[9px] text-neutral-500 uppercase tracking-wider">Voice</span>
                            <span className="font-bold text-neutral-300 capitalize">{agent.voice}</span>
                          </div>
                          <div>
                            <span className="block text-[9px] text-neutral-500 uppercase tracking-wider">Language</span>
                            <span className="font-bold text-neutral-300">{agent.language}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="block text-[9px] text-neutral-500 uppercase tracking-wider">Assigned Number</span>
                            <span className="font-semibold text-neutral-400 flex items-center gap-1">
                              <Phone className="w-3 h-3 text-zinc-600 shrink-0" />
                              {agent.phone_number || 'No number assigned'}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-zinc-900/60 pt-4 mt-5 flex items-center justify-between">
                        <div className="text-xs">
                          <span className="block text-[8px] text-neutral-500 uppercase">Usage Cost</span>
                          <span className="font-bold text-white">${agent.usage_cost?.toFixed(2) || '0.00'}</span>
                        </div>
                        
                        <button
                          onClick={() => {
                            setFilterAgent(agent.id);
                            setActiveTab('voice_calls');
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-neutral-300 hover:text-white hover:border-zinc-700 hover:bg-zinc-800 transition-all cursor-pointer"
                        >
                          <List className="w-3.5 h-3.5" />
                          <span>View Calls</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* CALL LOGS VIEW */}
          {/* ========================================================================= */}
          {activeTab === 'voice_calls' && (
            <div className="space-y-6">
              {/* Filters Toolbar */}
              <div className="glass-panel border border-zinc-900 rounded-2xl p-5 flex flex-wrap items-center gap-4">
                <div className="relative shrink-0 w-64">
                  <input
                    type="text"
                    placeholder="Search name, phone, call ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-xl admin-input text-xs"
                  />
                  <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3" />
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400">
                  <div className="flex items-center gap-1.5">
                    <Bot className="w-3.5 h-3.5 text-zinc-500" />
                    <select
                      value={filterAgent}
                      onChange={(e) => setFilterAgent(e.target.value)}
                      className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none"
                    >
                      <option value="All">All Agents</option>
                      {agents.map((a) => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Filter className="w-3.5 h-3.5 text-zinc-500" />
                    <select
                      value={filterDirection}
                      onChange={(e) => setFilterDirection(e.target.value)}
                      className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none"
                    >
                      <option value="All">All Directions</option>
                      <option value="INBOUND">Inbound</option>
                      <option value="OUTBOUND">Outbound</option>
                      <option value="WEB">Web Demo</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-zinc-500" />
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none"
                    >
                      <option value="All">All Outcomes</option>
                      <option value="COMPLETED">Answered</option>
                      <option value="IN PROGRESS">In Progress</option>
                      <option value="BUSY">Busy</option>
                      <option value="NO ANSWER">No Answer</option>
                      <option value="FAILED">Failed</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-zinc-500" />
                    <select
                      value={filterSentiment}
                      onChange={(e) => setFilterSentiment(e.target.value)}
                      className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none"
                    >
                      <option value="All">All Sentiment</option>
                      <option value="POSITIVE">Positive</option>
                      <option value="NEUTRAL">Neutral</option>
                      <option value="NEGATIVE">Negative</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Table */}
              {filteredCalls.length === 0 ? (
                <div className="glass-panel border border-zinc-900 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                  <AudioLines className="w-12 h-12 text-zinc-700 mb-4" />
                  <h3 className="text-base font-bold text-white mb-1">No Call Logs Found</h3>
                  <p className="text-xs text-neutral-500 max-w-sm">
                    {searchQuery || filterAgent !== 'All' || filterDirection !== 'All' || filterStatus !== 'All' || filterSentiment !== 'All'
                      ? 'No calls match the selected filters.'
                      : 'Voice calls and audio simulations will appear here once calls concluding webhooks occur.'}
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/20">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-900 bg-zinc-900/40 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                          <th className="px-6 py-4">Call Logs</th>
                          <th className="px-6 py-4">Call Date</th>
                          <th className="px-6 py-4">Bot Name</th>
                          <th className="px-6 py-4">From Number</th>
                          <th className="px-6 py-4">To Number</th>
                          <th className="px-6 py-4">Duration</th>
                          <th className="px-6 py-4">Call Type</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Ended By</th>
                          <th className="px-6 py-4">Cost (USD)</th>
                          <th className="px-6 py-4">INR</th>
                          <th className="px-6 py-4">Recording</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-905 text-xs text-neutral-300">
                        {filteredCalls.map((call) => {
                          const durationSecs = getCallDuration(call);
                          const mins = Math.floor(durationSecs / 60);
                          const secs = durationSecs % 60;
                          const formattedDuration = `${mins}:${secs.toString().padStart(2, '0')}`;

                          // Dynamically evaluate Ended By from raw payload
                          let endedBy = 'User';
                          try {
                            if (call.rawPayload) {
                              const parsed = JSON.parse(call.rawPayload);
                              if (parsed.hangup_source === 'bot' || parsed.hangup_source === 'agent' || parsed.hangup_source === 'AI Agent') {
                                endedBy = 'AI Agent';
                              } else if (parsed.hangup_source === 'system') {
                                endedBy = 'System';
                              }
                            }
                          } catch {}

                          // Format Date: August 25, 2026 at 01:59 PM
                          let formattedDate = 'N/A';
                          try {
                            formattedDate = new Date(call.callDate).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                              hour12: true
                            }).replace(' at ', ', ').replace(/(\d{4}),/, '$1 at');
                          } catch {}

                          return (
                            <tr key={call.id} className="hover:bg-zinc-900/10 transition-colors">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <button
                                  onClick={() => setSelectedCall(call)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] font-extrabold text-neutral-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                                >
                                  <Eye className="w-3 h-3 text-blue-500" />
                                  <span>View Logs</span>
                                </button>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap font-medium text-neutral-400">
                                {formattedDate}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap font-semibold text-white">
                                {call.agentName}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap font-mono text-neutral-300">
                                {call.direction === 'OUTBOUND' ? '+918045440299' : call.phone}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap font-mono text-neutral-300">
                                {call.direction === 'INBOUND' ? '+918045440299' : call.phone}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap font-semibold">
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3 h-3 text-neutral-500" /> {formattedDuration}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-neutral-400 capitalize">
                                {call.channelType === 'web' ? 'Voice Web' : 'Call'}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold lowercase ${
                                  call.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                  call.status === 'IN PROGRESS' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                                  'bg-red-500/10 text-red-400 border border-red-500/20'
                                }`}>
                                  {call.status.toLowerCase()}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-neutral-400">
                                  {endedBy}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap font-bold text-white">
                                $ {getCallCost(call).toFixed(3)}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap font-bold text-neutral-300">
                                ₹ {getCallCostInr(call).toFixed(2)}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                {call.recordingUrl ? (
                                  <div className="flex items-center gap-2 bg-zinc-900/40 border border-zinc-900 rounded-xl px-2.5 py-1.5 w-fit">
                                    <button
                                      onClick={() => setSelectedCall(call)}
                                      className="text-emerald-400 hover:text-emerald-300 cursor-pointer"
                                      title="Play Call Recording"
                                    >
                                      <PlayCircle className="w-4.5 h-4.5" />
                                    </button>
                                    <div className="flex gap-0.5 items-end h-3 w-16">
                                      <div className="bg-zinc-700 h-2 w-0.5 rounded-full animate-pulse" />
                                      <div className="bg-emerald-500 h-3 w-0.5 rounded-full" />
                                      <div className="bg-zinc-700 h-1.5 w-0.5 rounded-full" />
                                      <div className="bg-emerald-500 h-2.5 w-0.5 rounded-full animate-pulse" />
                                      <div className="bg-zinc-700 h-1 w-0.5 rounded-full" />
                                      <div className="bg-zinc-700 h-2.5 w-0.5 rounded-full animate-pulse" />
                                      <div className="bg-emerald-500 h-2 w-0.5 rounded-full" />
                                      <div className="bg-zinc-700 h-1.5 w-0.5 rounded-full" />
                                    </div>
                                    <a
                                      href={call.recordingUrl.startsWith('/') ? `https://omnidim.io${call.recordingUrl}` : call.recordingUrl}
                                      download
                                      target="_blank"
                                      rel="noreferrer"
                                      className="text-neutral-500 hover:text-white cursor-pointer ml-1"
                                      title="Download Recording"
                                    >
                                      <Download className="w-3.5 h-3.5" />
                                    </a>
                                  </div>
                                ) : (
                                  <span className="text-neutral-500">None</span>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* CRM LEADS CRM VIEW */}
          {/* ========================================================================= */}
          {activeTab === 'voice_leads' && (
            <div className="space-y-6">
              {/* Header toolbar */}
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="relative max-w-sm">
                    <input
                      type="text"
                      placeholder="Search CRM leads..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-64 pl-9 pr-4 py-2 rounded-xl admin-input text-xs"
                    />
                    <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3.5" />
                  </div>

                  <select
                    value={filterLeadStatus}
                    onChange={(e) => setFilterLeadStatus(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none"
                  >
                    <option value="All">All Lead Statuses</option>
                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="QUALIFIED">Qualified</option>
                    <option value="FOLLOW_UP">Follow-up</option>
                    <option value="DEMO_REQUESTED">Demo Requested</option>
                    <option value="QUOTATION_REQUESTED">Quotation Requested</option>
                    <option value="CONVERTED">Converted</option>
                    <option value="NOT_INTERESTED">Not Interested</option>
                    <option value="DO_NOT_CONTACT">Do Not Contact</option>
                  </select>

                  <select
                    value={filterSentiment}
                    onChange={(e) => setFilterSentiment(e.target.value)}
                    className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-1.5 text-xs text-white focus:outline-none"
                  >
                    <option value="All">All Temperatures</option>
                    <option value="HOT">🔥 Hot</option>
                    <option value="WARM">⚡ Warm</option>
                    <option value="COLD">❄️ Cold</option>
                  </select>
                </div>

                <button
                  onClick={() => {
                    if (currentRole === 'VIEWER') {
                      showToast('Permission Denied: Viewer cannot add leads.', 'error');
                    } else {
                      setNewLeadModal(true);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/10 cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Add Lead</span>
                </button>
              </div>

              {/* CRM leads table */}
              {filteredCrmLeads.length === 0 ? (
                <div className="glass-panel border border-zinc-900 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                  <Users className="w-12 h-12 text-zinc-700 mb-4" />
                  <h3 className="text-base font-bold text-white mb-1">No Leads in CRM</h3>
                  <p className="text-xs text-neutral-500 max-w-sm">
                    {searchQuery ? "No leads match filters." : "Leads from website forms will appear here automatically."}
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/20">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-900 bg-zinc-900/40 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                          <th className="px-6 py-4">Name</th>
                          <th className="px-6 py-4">Phone</th>
                          <th className="px-6 py-4">Email</th>
                          <th className="px-6 py-4">Company</th>
                          <th className="px-6 py-4">Temperature</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Last Contacted</th>
                          <th className="px-6 py-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-905 text-xs text-neutral-300">
                        {filteredCrmLeads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-zinc-900/10 transition-colors">
                            <td className="px-6 py-4 font-bold text-white whitespace-nowrap">
                              <button
                                onClick={() => setSelectedLead(lead)}
                                className="hover:text-blue-400 hover:underline text-left cursor-pointer font-bold"
                              >
                                {lead.name}
                              </button>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap font-mono">{lead.phone}</td>
                            <td className="px-6 py-4">{lead.email || '—'}</td>
                            <td className="px-6 py-4">{lead.company || '—'}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${
                                lead.leadTemperature === 'HOT' ? 'bg-red-500/10 text-red-400' :
                                lead.leadTemperature === 'WARM' ? 'bg-amber-500/10 text-amber-400' :
                                'bg-blue-500/10 text-blue-400'
                              }`}>
                                {lead.leadTemperature}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${
                                ['CONVERTED', 'QUALIFIED'].includes(lead.leadStatus) ? 'bg-emerald-500/10 text-emerald-400' :
                                ['NEW', 'FOLLOW_UP'].includes(lead.leadStatus) ? 'bg-blue-500/10 text-blue-400' :
                                'bg-zinc-500/10 text-neutral-400'
                              }`}>
                                {lead.leadStatus.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-neutral-500 whitespace-nowrap">
                              {lead.lastContactedAt
                                ? new Date(lead.lastContactedAt).toLocaleDateString()
                                : 'Never contacted'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => setSelectedLead(lead)}
                                  className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                                  title="View lead timeline"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                                
                                <button
                                  disabled={['VIEWER', 'SALES'].includes(currentRole)}
                                  onClick={() => {
                                    setConfirmCallLead(lead);
                                    if (agents.length > 0) setConfirmCallAgentId(agents[0].id);
                                  }}
                                  className="p-1.5 rounded-lg bg-blue-900/10 border border-blue-500/20 text-blue-400 hover:text-white hover:bg-blue-600/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                  title="Trigger Outbound AI Call"
                                >
                                  <PhoneCall className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* OUTBOUND CAMPAIGNS VIEW */}
          {/* ========================================================================= */}
          {activeTab === 'voice_campaigns' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs text-neutral-500">Create and run multi-lead AI voice dialing runs.</span>
                <button
                  onClick={() => {
                    if (['VIEWER', 'SALES'].includes(currentRole)) {
                      showToast('Permission Denied: Unauthorized campaign creation.', 'error');
                    } else {
                      setNewCampaignModal(true);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/10 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Create Campaign</span>
                </button>
              </div>

              {campaigns.length === 0 ? (
                <div className="glass-panel border border-zinc-900 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                  <FileSpreadsheet className="w-12 h-12 text-zinc-700 mb-4" />
                  <h3 className="text-base font-bold text-white mb-1">No Active Campaigns</h3>
                  <p className="text-xs text-neutral-500 max-w-sm">
                    Campaigns allow you to dial multiple CRM leads sequentially using an AI agent. Create one using lead filters or a CSV upload.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {campaigns.map((camp) => (
                    <div key={camp.id} className="glass-panel border border-zinc-900 rounded-2xl p-6 space-y-4 hover:border-zinc-800 transition-colors">
                      <div className="flex justify-between items-start flex-wrap gap-4">
                        <div>
                          <h4 className="font-extrabold text-white text-base">{camp.name}</h4>
                          <div className="flex items-center gap-3 text-[10px] text-neutral-500 mt-1">
                            <span>Agent: <strong className="text-neutral-400">{camp.agentName}</strong></span>
                            <span>•</span>
                            <span>Created: {new Date(camp.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold ${
                            camp.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400' :
                            camp.status === 'RUNNING' ? 'bg-amber-500/10 text-amber-400 animate-pulse' :
                            camp.status === 'PAUSED' ? 'bg-blue-500/10 text-blue-400' :
                            'bg-zinc-900 border border-zinc-800 text-neutral-500'
                          }`}>
                            {camp.status}
                          </span>

                          <div className="flex gap-2">
                            {camp.status === 'QUEUED' || camp.status === 'PAUSED' ? (
                              <button
                                onClick={() => handleCampaignAction(camp.id, 'RUNNING')}
                                className="p-1.5 rounded-lg bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                                title="Start Campaign"
                              >
                                <Play className="w-3.5 h-3.5" />
                              </button>
                            ) : camp.status === 'RUNNING' ? (
                              <button
                                onClick={() => handleCampaignAction(camp.id, 'PAUSED')}
                                className="p-1.5 rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                                title="Pause Campaign"
                              >
                                <Pause className="w-3.5 h-3.5" />
                              </button>
                            ) : null}

                            {camp.status !== 'COMPLETED' && camp.status !== 'CANCELLED' && (
                              <button
                                onClick={() => handleCampaignAction(camp.id, 'CANCELLED')}
                                className="p-1.5 rounded-lg bg-red-650/10 border border-red-500/20 text-red-400 hover:bg-red-650 hover:text-white transition-colors cursor-pointer"
                                title="Cancel Campaign"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Progress bar */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs font-semibold text-neutral-500">
                          <span>Progress: {camp.completed} / {camp.totalLeads} calls finished</span>
                          <span>Success rate: {camp.successRate.toFixed(0)}%</span>
                        </div>
                        <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden flex">
                          <div className="bg-emerald-500 h-full" style={{ width: `${(camp.completed / camp.totalLeads) * 100}%` }} />
                          <div className="bg-red-500 h-full" style={{ width: `${(camp.failed / camp.totalLeads) * 100}%` }} />
                          <div className="bg-amber-500 h-full" style={{ width: `${(camp.calling / camp.totalLeads) * 100}%` }} />
                        </div>
                      </div>

                      {/* Stat breakdown */}
                      <div className="grid grid-cols-5 gap-2 text-center text-[10px] bg-zinc-950/40 border border-zinc-905 rounded-xl py-2">
                        <div>
                          <span className="block text-neutral-500">Queued</span>
                          <span className="font-bold text-white">{camp.queued}</span>
                        </div>
                        <div>
                          <span className="block text-neutral-500">Calling</span>
                          <span className="font-bold text-amber-400">{camp.calling}</span>
                        </div>
                        <div>
                          <span className="block text-neutral-500">Completed</span>
                          <span className="font-bold text-emerald-400">{camp.completed}</span>
                        </div>
                        <div>
                          <span className="block text-neutral-500">No Answer</span>
                          <span className="font-bold text-zinc-400">{camp.noAnswer}</span>
                        </div>
                        <div>
                          <span className="block text-neutral-500">Failed</span>
                          <span className="font-bold text-red-400">{camp.failed}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* PHONE NUMBERS ATTACH config */}
          {/* ========================================================================= */}
          {activeTab === 'voice_numbers' && (
            <div className="space-y-6">
              <span className="text-xs text-neutral-500">Attach and detach active OmniDimension phone numbers to different Voice AI agents.</span>
              
              {phoneNumbers.length === 0 ? (
                <div className="glass-panel border border-zinc-900 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                  <Phone className="w-12 h-12 text-zinc-700 mb-4" />
                  <h3 className="text-base font-bold text-white mb-1">No Phone Numbers Found</h3>
                  <p className="text-xs text-neutral-500 max-w-sm">
                    No active phone numbers are linked to this OmniDimension API key. Register virtual numbers in your OmniDimension dashboard.
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/20">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-900 bg-zinc-900/40 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                          <th className="px-6 py-4">Virtual Phone Number</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Assigned Agent Assignment</th>
                          <th className="px-6 py-4">Actions (Update Assigned Agent)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-905 text-xs text-neutral-300">
                        {phoneNumbers.map((num) => (
                          <tr key={num.id} className="hover:bg-zinc-900/10 transition-colors">
                            <td className="px-6 py-4 font-bold text-white font-mono whitespace-nowrap">{num.phone_number}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${
                                num.status === 'assigned' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-zinc-900 text-neutral-500'
                              }`}>
                                {num.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap font-semibold">
                              {num.agent_id 
                                ? (agents.find((a) => a.id === num.agent_id)?.name || `Agent ID: ${num.agent_id}`)
                                : 'Unassigned'}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <select
                                disabled={currentRole !== 'SUPER_ADMIN'}
                                value={num.agent_id || ''}
                                onChange={(e) => handleAttachNumber(num.id, e.target.value)}
                                className="bg-zinc-900 border border-zinc-800 rounded-xl px-2 py-1 text-xs text-white focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed"
                              >
                                <option value="">Unassigned / Detached</option>
                                {agents.map((a) => (
                                  <option key={a.id} value={a.id}>{a.name}</option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* AUDIT LOGS VIEW */}
          {/* ========================================================================= */}
          {activeTab === 'voice_audit' && (
            <div className="space-y-6">
              <span className="text-xs text-neutral-500">Security event logging for all administrative modifications.</span>
              
              {auditLogs.length === 0 ? (
                <div className="glass-panel border border-zinc-900 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                  <Shield className="w-12 h-12 text-zinc-700 mb-4" />
                  <h3 className="text-base font-bold text-white mb-1">No Audit Logs Available</h3>
                  <p className="text-xs text-neutral-500 max-w-sm">
                    Events will register here once administrative actions occur.
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950/20">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-900 bg-zinc-900/40 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                          <th className="px-6 py-4">Action</th>
                          <th className="px-6 py-4">Authorized Admin</th>
                          <th className="px-6 py-4">Event Details</th>
                          <th className="px-6 py-4">Timestamp</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-905 text-xs text-neutral-300">
                        {auditLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-zinc-900/10 transition-colors">
                            <td className="px-6 py-4 font-bold text-white whitespace-nowrap">{log.action}</td>
                            <td className="px-6 py-4 whitespace-nowrap font-semibold text-blue-400">{log.adminUser}</td>
                            <td className="px-6 py-4 max-w-sm truncate" title={log.details || ''}>{log.details || '—'}</td>
                            <td className="px-6 py-4 text-neutral-500 whitespace-nowrap">
                              {new Date(log.createdAt).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================================= */}
          {/* SETTINGS VIEW */}
          {/* ========================================================================= */}
          {activeTab === 'voice_settings' && (
            <div className="space-y-6 max-w-3xl">
              
              {/* Permissions selector */}
              <div className="glass-panel border border-zinc-900 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-blue-400" /> Permission Simulator Role Override
                </h3>
                <p className="text-xs text-neutral-500">
                  Choose a permission role to test visibility, campaign dispatches, settings locking, and read-only states in the dashboard:
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
                  {[
                    { role: 'SUPER_ADMIN', desc: 'Read/Write + Mapping settings' },
                    { role: 'ADMIN', desc: 'Read/Write (No setting mapping)' },
                    { role: 'SALES', desc: 'Leads, Calls & Transcripts only' },
                    { role: 'VIEWER', desc: 'Read-only access to all panels' },
                  ].map((r) => (
                    <button
                      key={r.role}
                      onClick={() => {
                        setCurrentRole(r.role as AdminRole);
                        showToast(`Simulated role switched to ${r.role.replace('_', ' ')}`, 'info');
                      }}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        currentRole === r.role
                          ? 'bg-blue-600/10 border-blue-500/50 text-white shadow-inner'
                          : 'bg-zinc-900/40 border-zinc-850 text-neutral-400 hover:border-zinc-700'
                      }`}
                    >
                      <span className="font-extrabold text-xs tracking-wider">{r.role.replace('_', ' ')}</span>
                      <span className="text-[9px] text-neutral-500 mt-1 leading-tight">{r.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Webhook Configuration */}
              <div className="glass-panel border border-zinc-900 rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-blue-400" /> HOW TO CONNECT OMNIDIMENSION WEBHOOK
                </h3>
                <p className="text-xs text-neutral-500">
                  To synchronize post-call details (transcripts, cost metrics, audio recordings, and CRM updates) from OmniDimension to Techie Guys automatically:
                </p>
                <div className="space-y-3 bg-zinc-950/60 border border-zinc-900 rounded-xl p-4 text-xs">
                  <div>
                    <span className="block text-[10px] text-zinc-500 font-bold uppercase mb-1">1. Webhook Destination URL</span>
                    <div className="flex items-center gap-2 bg-zinc-900 px-3 py-2 rounded-lg font-mono text-[10px] text-white">
                      <span>https://yourdomain.com/api/webhooks/omnidimension?token=visionx-secret-webhook-key</span>
                    </div>
                  </div>
                  <div className="text-neutral-400 space-y-1.5 leading-relaxed">
                    <p><strong>2. Post-call setup:</strong> Login to the <a href="https://omnidim.io" target="_blank" rel="noreferrer" className="text-blue-400 hover:underline">OmniDimension Dashboard</a>.</p>
                    <p><strong>3. Configure Agent:</strong> Select your AI Agent {"->"} Settings {"->"} Webhooks {"->"} Add post-call webhook and paste the URL above.</p>
                    <p><strong>4. Verification token:</strong> The secret token `token=visionx-secret-webhook-key` protects the API from unauthorized payloads.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ==========================================
            MODAL OVERLAYS & DIALOGS
        ========================================== */}

        {/* 1. CALL DETAILS MODAL */}
        <AnimatePresence>
          {selectedCall && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-zinc-950 border border-zinc-850 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative shadow-2xl"
              >
                <button
                  onClick={() => setSelectedCall(null)}
                  className="absolute top-6 right-6 p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-neutral-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="border-b border-zinc-900 pb-5">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Voice Call Detail Report</span>
                  <h3 className="text-xl font-extrabold text-white mt-1">{selectedCall.customerName || 'Call Logs'}</h3>
                  <span className="text-[9px] font-mono text-neutral-500 font-bold select-all">Omni Call ID: {selectedCall.omnidimCallId}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-zinc-950 border border-zinc-900 rounded-2xl p-5 shadow-lg relative overflow-hidden">
                  <div className="space-y-1">
                    <span className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Phone Number</span>
                    <span className="font-extrabold text-white font-mono text-sm block">{selectedCall.phone}</span>
                  </div>
                  <div className="space-y-1 sm:border-l border-zinc-900 sm:pl-4">
                    <span className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Voice Agent</span>
                    <span className="font-extrabold text-white text-sm block">{selectedCall.agentName}</span>
                  </div>
                  <div className="space-y-1 border-l border-zinc-900 pl-4">
                    <span className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Outcome Status</span>
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-extrabold capitalize mt-1 ${
                      selectedCall.status === 'COMPLETED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      selectedCall.status === 'IN PROGRESS' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                      'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        selectedCall.status === 'COMPLETED' ? 'bg-emerald-400' :
                        selectedCall.status === 'IN PROGRESS' ? 'bg-amber-400' :
                        'bg-red-400'
                      }`} />
                      {selectedCall.status.toLowerCase()}
                    </span>
                  </div>
                  <div className="space-y-1 border-l border-zinc-900 pl-4">
                    <span className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Duration</span>
                    <span className="font-extrabold text-white text-sm block">{getCallDuration(selectedCall)} seconds</span>
                  </div>
                </div>

                {/* Call Recording Player */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-white">Call Audio Recording</h4>
                  {selectedCall.recordingUrl ? (
                    <AudioPlayer 
                      src={selectedCall.recordingUrl && selectedCall.recordingUrl.startsWith('/') ? `https://omnidim.io${selectedCall.recordingUrl}` : selectedCall.recordingUrl} 
                    />
                  ) : (
                    <div className="bg-zinc-900/25 border border-dashed border-zinc-900 rounded-xl p-6 text-center text-xs text-neutral-500">
                      Recording not available yet.
                    </div>
                  )}
                </div>

                {/* AI Summary and transcripts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-white">AI Conversation Summary</h4>
                      <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-4 text-xs text-neutral-300 leading-relaxed min-h-24">
                        {selectedCall.summary || 'Summary unavailable.'}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-xs">
                      <div className="bg-zinc-900/20 border border-zinc-900 rounded-xl p-3.5">
                        <span className="block text-neutral-500">Sentiment Score</span>
                        <span className="font-bold text-white capitalize mt-0.5 block">{selectedCall.sentiment || 'NEUTRAL'}</span>
                      </div>
                      <div className="bg-zinc-900/20 border border-zinc-900 rounded-xl p-3.5">
                        <span className="block text-neutral-500">Cost (USD)</span>
                        <span className="font-bold text-white mt-0.5 block">${getCallCost(selectedCall).toFixed(3)}</span>
                      </div>
                      <div className="bg-zinc-900/20 border border-zinc-900 rounded-xl p-3.5">
                        <span className="block text-neutral-500">Cost (INR)</span>
                        <span className="font-bold text-white mt-0.5 block">₹{getCallCostInr(selectedCall).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Transcript box */}
                  <div className="space-y-2 flex flex-col">
                    <h4 className="text-xs font-bold text-white flex justify-between">
                      <span>Conversation Transcript</span>
                    </h4>
                    
                    <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-4 text-xs text-neutral-300 h-64 overflow-y-auto space-y-3">
                      {(() => {
                        if (!selectedCall.transcript) return 'Transcript unavailable.';
                        try {
                          // Try parsing JSON list of items
                          const parsed = JSON.parse(selectedCall.transcript);
                          if (Array.isArray(parsed)) {
                            return parsed.map((item: { sender?: string; text?: string }, idx: number) => (
                              <div key={idx} className="space-y-0.5" style={{ contentVisibility: 'auto' }}>
                                <span className={`text-[9px] font-bold block uppercase tracking-wider ${item.sender === 'user' ? 'text-blue-400' : 'text-purple-400'}`}>
                                  {item.sender === 'user' ? 'Customer' : 'Voice AI'}
                                </span>
                                <p className="leading-relaxed">{item.text}</p>
                              </div>
                            ));
                          }
                        } catch {}
                        
                        // Fallback: split by HTML breaks and format each dialogue line nicely
                        const lines = selectedCall.transcript.split(/<br\s*\/?>/gi);
                        return lines.map((line, idx) => {
                          if (!line.trim()) return null;
                          const isAI = line.startsWith('LLM:') || line.startsWith('Agent:') || line.startsWith('System:');
                          const text = isAI ? line.replace(/^(LLM:|Agent:|System:)\s*/, '') : line;
                          const sender = isAI ? 'Voice AI' : 'Customer';
                          return (
                            <div key={idx} className="space-y-0.5" style={{ contentVisibility: 'auto' }}>
                              <span className={`text-[9px] font-bold block uppercase tracking-wider ${isAI ? 'text-purple-400' : 'text-blue-400'}`}>
                                {sender}
                              </span>
                              <p className="leading-relaxed">{text}</p>
                            </div>
                          );
                        });
                      })()}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 2. CRM LEAD TIMELINE SIDEBAR */}
        <AnimatePresence>
          {selectedLead && (
            <div className="fixed inset-y-0 right-0 z-40 w-full max-w-lg bg-zinc-950 border-l border-zinc-900 shadow-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-zinc-905 pb-5 mb-6">
                  <div>
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">CRM LEAD TIMELINE</span>
                    <h3 className="text-lg font-extrabold text-white mt-0.5">{selectedLead.name}</h3>
                  </div>
                  <button
                    onClick={() => setSelectedLead(null)}
                    className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-neutral-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                {/* Timeline */}
                <div className="space-y-6 overflow-y-auto max-h-[60vh] pr-2">
                  {compiledLeadTimeline.map((evt, idx) => (
                    <div key={idx} className="flex gap-4 relative">
                      {idx !== compiledLeadTimeline.length - 1 && (
                        <div className="absolute top-6 left-3 bottom-0 w-0.5 bg-zinc-900 -mb-6" />
                      )}
                      
                      <div className={`w-6.5 h-6.5 rounded-full border flex items-center justify-center shrink-0 text-white z-10 ${
                        evt.type === 'creation' ? 'bg-blue-600/10 border-blue-500/30 text-blue-400' :
                        evt.type === 'follow_up' ? 'bg-amber-600/10 border-amber-500/30 text-amber-400' :
                        'bg-purple-600/10 border-purple-500/30 text-purple-400'
                      }`}>
                        {evt.type === 'creation' ? <ClipboardList className="w-3.5 h-3.5" /> :
                         evt.type === 'follow_up' ? <Clock className="w-3.5 h-3.5" /> :
                         <Phone className="w-3.5 h-3.5" />}
                      </div>

                      <div className="space-y-1">
                        <span className="text-xs font-bold text-white block">{evt.title}</span>
                        <p className="text-[11px] text-neutral-400 leading-relaxed">{evt.description}</p>
                        <span className="text-[9px] text-neutral-600 block pt-0.5">{evt.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action trigger footer */}
              <div className="border-t border-zinc-905 pt-5 flex items-center justify-between mt-6 bg-zinc-950">
                <div>
                  <span className="block text-[8px] text-neutral-500 uppercase">Contact Status</span>
                  <span className="font-bold text-white capitalize text-xs">{selectedLead.leadStatus.replace('_', ' ').toLowerCase()}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    disabled={['VIEWER', 'SALES'].includes(currentRole)}
                    onClick={() => {
                      setConfirmCallLead(selectedLead);
                      setSelectedLead(null);
                      if (agents.length > 0) setConfirmCallAgentId(agents[0].id);
                    }}
                    className="inline-flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-blue-600 font-bold text-xs text-white hover:bg-blue-500 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call Lead</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* 3. CONFIRM DIAL DISPATCH DIALOG */}
        <AnimatePresence>
          {confirmCallLead && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-zinc-950 border border-zinc-850 rounded-3xl w-full max-w-md p-6 space-y-5 relative shadow-2xl"
              >
                <h3 className="text-base font-extrabold text-white flex items-center gap-1.5">
                  <PhoneCall className="w-5 h-5 text-blue-500" /> Confirm Outbound Call Dispatch
                </h3>

                <div className="space-y-4 text-xs">
                  <div className="bg-zinc-900/40 border border-zinc-900 rounded-xl p-3.5 text-neutral-300">
                    <p>Are you sure you want to dial <strong>{confirmCallLead.name}</strong> at <strong>{confirmCallLead.phone}</strong>?</p>
                    <p className="text-[10px] text-neutral-500 mt-2">The call will be dispatched instantly using the chosen AI agent.</p>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      Select Voice Agent
                    </label>
                    <select
                      value={confirmCallAgentId}
                      onChange={(e) => setConfirmCallAgentId(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    >
                      {agents.map((a) => (
                        <option key={a.id} value={a.id}>{a.name} ({a.language})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      Contact Reason / Variables (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Outbound scheduling call"
                      value={confirmCallReason}
                      onChange={(e) => setConfirmCallReason(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl admin-input-dark text-xs"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    onClick={() => setConfirmCallLead(null)}
                    className="px-4 py-2 rounded-xl border border-zinc-800 text-xs font-semibold hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleTriggerCallDispatch}
                    className="px-5 py-2 rounded-xl bg-blue-600 font-bold text-xs text-white hover:bg-blue-500 transition-colors cursor-pointer"
                  >
                    Yes, Call Lead
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* DIRECT DIAL DIALOG */}
        <AnimatePresence>
          {directDialModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-zinc-950 border border-zinc-850 rounded-3xl w-full max-w-md p-6 space-y-5 relative shadow-2xl"
              >
                <h3 className="text-base font-extrabold text-white flex items-center gap-1.5">
                  <PhoneCall className="w-5 h-5 text-blue-500" /> Dial Any Phone Number
                </h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      Phone Number (include country code, e.g., +919573445521)
                    </label>
                    <input
                      type="text"
                      placeholder="+919573445521"
                      value={directDialPhone}
                      onChange={(e) => setDirectDialPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl admin-input-dark text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      Contact Name (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={directDialName}
                      onChange={(e) => setDirectDialName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl admin-input-dark text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      Select Voice Agent
                    </label>
                    <select
                      value={directDialAgentId}
                      onChange={(e) => setDirectDialAgentId(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    >
                      {agents.map((a) => (
                        <option key={a.id} value={a.id}>{a.name} ({a.language})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      Contact Reason / Prompt Context (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="Outbound scheduling call"
                      value={directDialReason}
                      onChange={(e) => setDirectDialReason(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl admin-input-dark text-xs"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    onClick={() => {
                      setDirectDialModal(false);
                      setDirectDialPhone('');
                      setDirectDialName('');
                      setDirectDialReason('');
                    }}
                    className="px-4 py-2 rounded-xl border border-zinc-800 text-xs font-semibold hover:bg-zinc-900 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDirectCallDispatch}
                    className="px-5 py-2 rounded-xl bg-blue-600 font-bold text-xs text-white hover:bg-blue-500 transition-colors cursor-pointer"
                  >
                    Initiate Outbound Call
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 4. NEW CRM LEAD MODAL */}
        <AnimatePresence>
          {newLeadModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-zinc-950 border border-zinc-850 rounded-3xl w-full max-w-md p-6 space-y-5 relative shadow-2xl"
              >
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                  <h3 className="text-base font-extrabold text-white flex items-center gap-1.5">
                    <UserPlus className="w-5 h-5 text-blue-500" /> Create New CRM Lead
                  </h3>
                  <button onClick={() => setNewLeadModal(false)} className="p-1 rounded bg-zinc-900 text-neutral-400 hover:text-white cursor-pointer"><X className="w-4 h-4" /></button>
                </div>

                <form onSubmit={handleCreateLead} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={leadForm.name}
                      onChange={(e) => setLeadForm((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm((prev) => ({ ...prev, phone: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Email</label>
                    <input
                      type="email"
                      value={leadForm.email}
                      onChange={(e) => setLeadForm((prev) => ({ ...prev, email: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Company / Organization</label>
                    <input
                      type="text"
                      value={leadForm.company}
                      onChange={(e) => setLeadForm((prev) => ({ ...prev, company: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Contact Reason / Requirements</label>
                    <textarea
                      rows={2}
                      value={leadForm.requirement}
                      onChange={(e) => setLeadForm((prev) => ({ ...prev, requirement: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex gap-3 justify-end pt-3">
                    <button
                      type="button"
                      onClick={() => setNewLeadModal(false)}
                      className="px-4 py-2 rounded-xl border border-zinc-800 text-xs font-semibold hover:bg-zinc-900 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-blue-600 font-bold text-xs text-white hover:bg-blue-500 transition-colors cursor-pointer"
                    >
                      Save Lead
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* 5. CREATE OUTBOUND CAMPAIGN MODAL */}
        <AnimatePresence>
          {newCampaignModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-zinc-950 border border-zinc-850 rounded-3xl w-full max-w-md p-6 space-y-5 relative shadow-2xl"
              >
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                  <h3 className="text-base font-extrabold text-white flex items-center gap-1.5">
                    <FileSpreadsheet className="w-5 h-5 text-blue-500" /> Create Outbound Campaign
                  </h3>
                  <button onClick={() => setNewCampaignModal(false)} className="p-1 rounded bg-zinc-900 text-neutral-400 hover:text-white cursor-pointer"><X className="w-4 h-4" /></button>
                </div>

                <form onSubmit={handleCreateCampaign} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Campaign Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Q3 Callback Run"
                      value={campaignForm.name}
                      onChange={(e) => setCampaignForm((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1">Dialing Agent</label>
                    <select
                      value={campaignForm.agentId}
                      onChange={(e) => setCampaignForm((prev) => ({ ...prev, agentId: e.target.value }))}
                      required
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    >
                      <option value="">Select AI Agent</option>
                      {agents.map((a) => (
                        <option key={a.id} value={a.id}>{a.name} ({a.language})</option>
                      ))}
                    </select>
                  </div>

                  {/* CSV Upload */}
                  <div className="border-2 border-dashed border-zinc-800 rounded-xl p-4 text-center space-y-2">
                    <FileSpreadsheet className="w-8 h-8 text-zinc-600 mx-auto" />
                    <span className="block text-[10px] text-neutral-400">CSV lead list upload</span>
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleCsvUpload}
                      className="hidden"
                      id="campaign-csv-upload"
                    />
                    <label
                      htmlFor="campaign-csv-upload"
                      className="inline-flex px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-neutral-400 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                    >
                      {campaignForm.csvFile ? 'Change CSV File' : 'Choose CSV File'}
                    </label>
                    {campaignForm.csvFile && (
                      <span className="block text-[9px] text-emerald-400 font-bold">
                        Attached: {campaignForm.csvFile.name} ({campaignForm.csvLeads.length} leads)
                      </span>
                    )}
                    {campaignUploadError && (
                      <span className="block text-[9px] text-red-400 font-bold">{campaignUploadError}</span>
                    )}
                  </div>

                  {/* Manual selection fallback if no CSV */}
                  {!campaignForm.csvFile && (
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                        Select CRM Leads Manually ({campaignForm.selectedLeadIds.length} chosen)
                      </label>
                      <div className="max-h-28 overflow-y-auto border border-zinc-850 rounded-xl p-2 bg-zinc-900/20 divide-y divide-zinc-900/60">
                        {crmLeads.map((l) => (
                          <label key={l.id} className="flex items-center gap-2 py-1.5 px-1 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={campaignForm.selectedLeadIds.includes(l.id)}
                              onChange={(e) => {
                                const selected = [...campaignForm.selectedLeadIds];
                                if (e.target.checked) {
                                  selected.push(l.id);
                                } else {
                                  const idx = selected.indexOf(l.id);
                                  if (idx !== -1) selected.splice(idx, 1);
                                }
                                setCampaignForm((prev) => ({ ...prev, selectedLeadIds: selected }));
                              }}
                              className="rounded bg-zinc-900 border-zinc-800 text-blue-600 focus:ring-0 focus:ring-offset-0"
                            />
                            <span className="text-[11px] font-bold text-white">{l.name} ({l.phone})</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 justify-end pt-3">
                    <button
                      type="button"
                      onClick={() => setNewCampaignModal(false)}
                      className="px-4 py-2 rounded-xl border border-zinc-800 text-xs font-semibold hover:bg-zinc-900 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-blue-600 font-bold text-xs text-white hover:bg-blue-500 transition-colors cursor-pointer"
                    >
                      Launch Campaign
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
export default AdminDashboard;
