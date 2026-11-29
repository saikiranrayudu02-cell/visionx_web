export interface OmniAgent {
  id: string;
  name: string;
  voice: string;
  language: string;
  status?: string; // e.g. "active", "draft"
  phone_number?: string;
  created_at?: string;
  total_calls?: number;
  last_call?: string;
  usage_cost?: number;
  system_prompt?: string;
  greeting?: string;
}

export interface OmniCallLog {
  id: string;
  call_request_id?: string;
  agent_id: string;
  agent_name?: string;
  to_number: string;
  from_number?: string;
  direction: 'INBOUND' | 'OUTBOUND' | 'WEB';
  call_status: 'COMPLETED' | 'BUSY' | 'FAILED' | 'NO ANSWER' | 'IN PROGRESS';
  duration?: number; // in seconds
  start_time?: string;
  end_time?: string;
  summary?: string;
  transcript?: string | Array<{ sender: 'agent' | 'user'; text: string; timestamp?: string }>;
  sentiment?: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  sentiment_details?: string;
  recording_url?: string;
  internal_recording_url?: string;
  recording_available_at?: string;
  cost?: number;
  currency?: string;
  follow_up_required?: boolean;
  follow_up_time?: string;
  extracted_variables?: Record<string, unknown>;
  channel_type?: string;
  raw_payload?: string;
  customer_name?: string;
  phone_number?: string;
  email?: string;
}

export interface OmniPhoneNumber {
  id: string;
  phone_number: string;
  status: 'assigned' | 'unassigned';
  agent_id?: string;
}

export interface OmniSession {
  session_id: string;
  ws_url: string;
  token?: string;
}
