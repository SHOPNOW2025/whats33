
export interface Contact {
  id: string;
  name: string;
  phone: string;
  status: 'pending' | 'sending' | 'sent' | 'failed';
  lastSent?: string;
  error?: string;
}

export interface CampaignConfig {
  minDelay: number;
  maxDelay: number;
  safeMode: boolean;
  messageTemplate: string;
}

export interface CampaignStats {
  total: number;
  sent: number;
  failed: number;
  pending: number;
  startTime?: Date;
}

export enum View {
  DASHBOARD = 'dashboard',
  CONTACTS = 'contacts',
  MESSAGING = 'messaging',
  SETTINGS = 'settings',
  AI_WRITER = 'ai_writer'
}
