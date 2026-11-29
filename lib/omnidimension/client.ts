import 'server-only';

import { OmniAgent, OmniCallLog, OmniPhoneNumber, OmniSession } from './types';

const API_KEY = process.env.OMNIDIM_API_KEY;
const BASE_URL = process.env.OMNIDIM_BASE_URL || 'https://omnidim.io/api/v1';

/**
 * Enhanced fetch wrapper with exponential backoff retry.
 * Retries on network errors, rate limits (429), and server errors (5xx).
 */
async function fetchWithRetry(url: string, options: RequestInit, retries = 3, delay = 1000): Promise<Response> {
  if (!API_KEY) {
    throw new Error('OmniDimension API key is not configured in environment variables.');
  }

  const headers = {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const finalOptions = {
    ...options,
    headers,
  };

  try {
    const res = await fetch(url, finalOptions);

    if ((res.status === 429 || res.status >= 500) && retries > 0) {
      const retryAfter = res.headers.get('Retry-After');
      const waitTime = retryAfter ? parseInt(retryAfter, 10) * 1000 : delay;
      console.warn(`OmniDimension API returned status ${res.status}. Retrying in ${waitTime}ms... (${retries} retries left)`);
      await new Promise((resolve) => setTimeout(resolve, waitTime));
      return fetchWithRetry(url, options, retries - 1, delay * 2);
    }

    return res;
  } catch (error) {
    if (retries > 0) {
      console.warn(`OmniDimension request failed: ${error}. Retrying in ${delay}ms... (${retries} retries left)`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      return fetchWithRetry(url, options, retries - 1, delay * 2);
    }
    throw error;
  }
}

/**
 * Handle API responses, normalize errors, and prevent leakage of secrets.
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let errorMsg = 'An error occurred while calling the OmniDimension API.';
    try {
      const errorData = await response.json();
      errorMsg = errorData.message || errorData.error || errorMsg;
    } catch {
      errorMsg = `API responded with status code ${response.status}: ${response.statusText}`;
    }
    
    // Log details server-side only
    console.error(`OmniDimension API Error: [Status ${response.status}] ${errorMsg}`);
    
    // Throw user-friendly message, scrubbing auth details
    throw new Error(errorMsg);
  }

  return response.json() as Promise<T>;
}

// ==========================================
// CLIENT METHODS
// ==========================================

interface RawOmniBot {
  id: string | number;
  name: string;
  voice: string;
  language?: string | string[];
  system_prompt?: string;
  greeting?: string;
}

interface RawOmniPhone {
  id: string | number;
  phone_number: string;
  active_bot_id?: string | number | null;
}

export async function listAgents(): Promise<OmniAgent[]> {
  const res = await fetchWithRetry(`${BASE_URL}/agents`, { method: 'GET' });
  const data = await handleResponse<{ bots?: RawOmniBot[]; agents?: RawOmniBot[] }>(res);
  const rawBots = data.bots || data.agents || [];
  return rawBots.map((bot) => ({
    id: String(bot.id),
    name: bot.name,
    voice: bot.voice,
    language: Array.isArray(bot.language) ? bot.language.join(', ') : (bot.language || ''),
    system_prompt: bot.system_prompt,
    greeting: bot.greeting
  }));
}

export async function getAgent(agentId: string): Promise<OmniAgent> {
  const res = await fetchWithRetry(`${BASE_URL}/agents/${agentId}`, { method: 'GET' });
  const data = await handleResponse<{ bot?: RawOmniBot } & Partial<RawOmniBot>>(res);
  const bot = (data.bot || data) as RawOmniBot;
  return {
    id: String(bot.id),
    name: bot.name,
    voice: bot.voice,
    language: Array.isArray(bot.language) ? bot.language.join(', ') : (bot.language || ''),
    system_prompt: bot.system_prompt,
    greeting: bot.greeting
  };
}

export async function listCallLogs(filters?: {
  pageno?: number;
  pagesize?: number;
  agentid?: string;
  call_status?: string;
  bulk_call_id?: string;
}): Promise<{ logs: OmniCallLog[]; total: number }> {
  const query = new URLSearchParams();
  if (filters) {
    if (filters.pageno) query.append('pageno', filters.pageno.toString());
    if (filters.pagesize) query.append('pagesize', filters.pagesize.toString());
    if (filters.agentid) query.append('agentid', filters.agentid);
    if (filters.call_status) query.append('call_status', filters.call_status);
    if (filters.bulk_call_id) query.append('bulk_call_id', filters.bulk_call_id);
  }

  const res = await fetchWithRetry(`${BASE_URL}/calls/logs?${query.toString()}`, { method: 'GET' });
  const data = await handleResponse<{
    call_log_data?: OmniCallLog[];
    logs?: OmniCallLog[];
    total_records?: number;
    total?: number;
  }>(res);
  const rawLogs = data.call_log_data || data.logs || [];
  const total = typeof data.total_records === 'number' ? data.total_records : (typeof data.total === 'number' ? data.total : rawLogs.length);
  return {
    logs: rawLogs,
    total: total
  };
}

export async function getCallLog(callId: string): Promise<OmniCallLog> {
  const res = await fetchWithRetry(`${BASE_URL}/calls/logs/${callId}`, { method: 'GET' });
  const data = await handleResponse<{
    call_log_data?: OmniCallLog[];
    log?: OmniCallLog;
  } & Partial<OmniCallLog>>(res);
  const rawLog = (data.call_log_data && data.call_log_data[0]) || data.log || (data as OmniCallLog);
  return rawLog;
}

export async function dispatchCall(
  agentId: string,
  phoneNumber: string,
  customVariables?: Record<string, unknown>,
  fromNumberId?: string
): Promise<{ call_id: string; status: string }> {
  // Validate phone number format briefly
  if (!phoneNumber || phoneNumber.length < 5) {
    throw new Error('Invalid phone number format provided.');
  }

  let actualFromNumberId = fromNumberId;
  if (!actualFromNumberId) {
    try {
      const numbers = await listPhoneNumbers().catch(() => []);
      const matched = numbers.find((n) => n.agent_id === agentId) || numbers[0];
      if (matched) {
        actualFromNumberId = matched.id;
      }
    } catch (e) {
      console.warn('Failed to auto-lookup from_number_id:', e);
    }
  }

  const payload: {
    agent_id: number;
    to_number: string;
    call_context: Record<string, unknown>;
    custom_variables: Record<string, unknown>;
    from_number_id?: number;
  } = {
    agent_id: Number(agentId),
    to_number: phoneNumber,
    call_context: customVariables || {},
    custom_variables: customVariables || {},
  };

  if (actualFromNumberId) {
    payload.from_number_id = Number(actualFromNumberId);
  }

  const res = await fetchWithRetry(`${BASE_URL}/calls/dispatch`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  
  const data = await handleResponse<{
    requestId?: string | number;
    call_id?: string | number;
    id?: string | number;
    status?: string;
  }>(res);
  return {
    call_id: String(data.requestId || data.call_id || data.id || ''),
    status: data.status || 'dispatched'
  };
}

export async function listPhoneNumbers(): Promise<OmniPhoneNumber[]> {
  const res = await fetchWithRetry(`${BASE_URL}/phone_number/list`, { method: 'GET' });
  const data = await handleResponse<{ phone_numbers?: RawOmniPhone[] }>(res);
  const rawNumbers = data.phone_numbers || [];
  return rawNumbers.map((num) => ({
    id: String(num.id),
    phone_number: num.phone_number,
    status: num.active_bot_id ? 'assigned' : 'unassigned',
    agent_id: num.active_bot_id ? String(num.active_bot_id) : undefined,
  }));
}

export async function getPhoneNumber(phoneNumberId: string): Promise<OmniPhoneNumber> {
  const list = await listPhoneNumbers();
  const found = list.find((num) => num.id === phoneNumberId);
  if (!found) throw new Error(`Phone number with ID ${phoneNumberId} not found.`);
  return found;
}

export async function attachNumberToAgent(numberId: string, agentId: string): Promise<{ success: boolean }> {
  const res = await fetchWithRetry(`${BASE_URL}/phone_number/attach`, {
    method: 'POST',
    body: JSON.stringify({
      phone_number_id: Number(numberId),
      agent_id: Number(agentId)
    }),
  });
  await handleResponse<Record<string, unknown>>(res);
  return { success: true };
}

export async function detachNumberFromAgent(numberId: string, _agentId?: string): Promise<{ success: boolean }> {
  void _agentId;
  const res = await fetchWithRetry(`${BASE_URL}/phone_number/detach`, {
    method: 'POST',
    body: JSON.stringify({
      phone_number_id: Number(numberId)
    }),
  });
  await handleResponse<Record<string, unknown>>(res);
  return { success: true };
}

export async function createVoiceSession(
  agentId: string,
  customVariables?: Record<string, unknown>
): Promise<OmniSession> {
  const payload = {
    agent_id: Number(agentId),
    type: 'voice',
    custom_variables: customVariables || {},
  };

  const res = await fetchWithRetry(`${BASE_URL}/sessions/create`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return handleResponse<OmniSession>(res);
}

// ==========================================
// NORMALIZATION LAYER
// ==========================================

export interface RawOmniCall {
  id?: string | number;
  call_id?: string | number;
  omnidim_call_id?: string | number;
  requestId?: string | number | { id?: string | number };
  call_request_id?: string | number | { id?: string | number };
  agent_id?: string | number;
  agentId?: string | number;
  bot_id?: string | number;
  agent_name?: string;
  agentName?: string;
  bot_name?: string;
  customer_name?: string;
  customerName?: string;
  name?: string;
  phone?: string;
  from_number?: string;
  to_number?: string;
  email?: string;
  direction?: string;
  call_direction?: string;
  status?: string;
  call_status?: string;
  channel_type?: string;
  channelType?: string;
  call_date?: string;
  start_time?: string;
  end_time?: string;
  time_of_call?: string;
  call_duration_in_minutes?: number | string;
  call_duration_in_seconds?: number | string;
  duration?: number | string;
  duration_seconds?: number;
  language?: string;
  sentiment?: string;
  sentiment_score?: string;
  sentiment_details?: string;
  sentiment_analysis_details?: string;
  sentimentDetails?: string;
  summary?: string;
  transcript?: string | unknown;
  call_conversation?: string;
  call_report?: {
    transcript?: unknown;
    sentiment?: string;
    summary?: string;
  };
  recording_url?: string | false | null;
  recordingUrl?: string | false | null;
  internal_recording_url?: string | false | null;
  internalRecordingUrl?: string | false | null;
  recording_available_at?: string;
  cost?: number;
  call_cost?: number;
  callCost?: number;
  currency?: string;
  follow_up_required?: boolean;
  followUpRequired?: boolean;
  follow_up_time?: string;
}

export function normalizeOmniCall(rawInput: RawOmniCall | OmniCallLog) {
  const raw = rawInput as RawOmniCall;
  const direction = (raw.direction || raw.call_direction || 'OUTBOUND').toUpperCase();
  
  // Inbound call matches caller number (from_number), outbound matches destination (to_number)
  const phone = direction === 'INBOUND'
    ? (raw.from_number || raw.phone || '')
    : (raw.to_number || raw.phone || '');

  const transcriptStr = typeof raw.transcript === 'string'
    ? raw.transcript
    : (raw.call_conversation || (raw.call_report?.transcript ? JSON.stringify(raw.call_report.transcript) : null));

  const status = (raw.status || raw.call_status || 'COMPLETED').toUpperCase();

  const reqIdObj = raw.call_request_id || raw.requestId || raw.omnidim_call_id;
  const requestId = reqIdObj
    ? (typeof reqIdObj === 'object' ? String(reqIdObj.id || '') : String(reqIdObj))
    : '';

  return {
    omnidimCallId: String(raw.id || raw.call_id || ''),
    requestId: requestId,
    agentId: String(raw.agent_id || raw.agentId || raw.bot_id || ''),
    agentName: raw.agent_name || raw.agentName || raw.bot_name || 'AI Assistant',
    customerName: raw.customer_name || raw.customerName || raw.name || null,
    phone: phone,
    email: raw.email || null,
    direction: direction,
    status: status,
    channelType: raw.channel_type || raw.channelType || 'voice',
    callDate: raw.call_date ? new Date(raw.call_date) : (raw.start_time ? new Date(raw.start_time) : (raw.time_of_call ? new Date(raw.time_of_call) : new Date())),
    startTime: raw.start_time ? new Date(raw.start_time) : null,
    endTime: raw.end_time ? new Date(raw.end_time) : null,
    durationSeconds: (() => {
      const minutes = Number(raw.call_duration_in_minutes || 0);
      const remainingSeconds = Number(raw.call_duration_in_seconds || raw.duration || 0);
      if (minutes > 0) {
        return (minutes * 60) + remainingSeconds;
      }
      return Number(raw.duration_seconds || raw.call_duration_in_seconds || raw.duration || 0);
    })(),
    language: raw.language || 'en',
    sentiment: raw.sentiment || raw.sentiment_score || raw.call_report?.sentiment || 'NEUTRAL',
    sentimentDetails: raw.sentiment_details || raw.sentiment_analysis_details || raw.sentimentDetails || null,
    summary: raw.summary || raw.call_report?.summary || null,
    transcript: transcriptStr,
    recordingUrl: (() => {
      const url = raw.recording_url === false ? null : (raw.recording_url || raw.recordingUrl || null);
      if (url && url.startsWith('/')) return `https://omnidim.io${url}`;
      return url;
    })(),
    internalRecordingUrl: (() => {
      const url = raw.internal_recording_url === false ? null : (raw.internal_recording_url || raw.internalRecordingUrl || null);
      if (url && url.startsWith('/')) return `https://omnidim.io${url}`;
      return url;
    })(),
    recordingAvailableAt: raw.recording_available_at ? new Date(raw.recording_available_at) : null,
    cost: raw.cost || raw.call_cost || raw.callCost || 0.0,
    costInr: Number(((raw.cost || raw.call_cost || raw.callCost || 0.0) * 83.5).toFixed(2)),
    currency: raw.currency || 'USD',
    followUpRequired: raw.follow_up_required || raw.followUpRequired || false,
    followUpTime: raw.follow_up_time ? new Date(raw.follow_up_time) : null,
    rawPayload: typeof raw === 'string' ? raw : JSON.stringify(raw),
  };
}

interface RawOmniAgent {
  id?: string;
  agent_id?: string;
  name?: string;
  voice?: string;
  language?: string;
  status?: string;
  phone_number?: string;
  phoneNumber?: string;
  created_at?: string;
  createdAt?: string;
  total_calls?: number;
  last_call?: string;
  usage_cost?: number;
}

export function normalizeOmniAgent(raw: RawOmniAgent): OmniAgent {
  return {
    id: raw.id || raw.agent_id || '',
    name: raw.name || 'Voice Assistant',
    voice: raw.voice || 'default',
    language: raw.language || 'English',
    status: raw.status || 'active',
    phone_number: raw.phone_number || raw.phoneNumber || undefined,
    created_at: raw.created_at || raw.createdAt || new Date().toISOString(),
    total_calls: raw.total_calls || 0,
    last_call: raw.last_call || undefined,
    usage_cost: raw.usage_cost || 0.0,
  };
}

interface RawOmniLead {
  name?: string;
  phone?: string;
  phone_number?: string;
  to_number?: string;
  email?: string;
  company?: string | null;
  requirement?: string | null;
  summary?: string | null;
  industry?: string | null;
  budget?: string | null;
  timeline?: string | null;
  preferred_language?: string;
  language?: string;
  source?: string;
}

export function normalizeOmniLeadData(raw: RawOmniLead) {
  return {
    name: raw.name || '',
    phone: raw.phone || raw.phone_number || raw.to_number || '',
    email: raw.email || '',
    company: raw.company || null,
    requirement: raw.requirement || raw.summary || null,
    industry: raw.industry || null,
    budget: raw.budget || null,
    timeline: raw.timeline || null,
    preferredLanguage: raw.preferred_language || raw.language || 'English',
    source: raw.source || 'WEBSITE',
  };
}
