export const VALIDATION_MODE = true;

export type ValidationRole = 'agencia' | 'turista';

export interface AgencyValidationPayload {
  role: 'agencia';
  createdAt: string;
  pains: string[];
  dailyInquiries: string;
  netPricePrivacyImportance: number;
  pilotInterest: string;
  botImprovementNote: string;
  agencyName: string;
  city: string;
  whatsapp: string;
}

export interface TouristValidationPayload {
  role: 'turista';
  createdAt: string;
  frustrations: string[];
  maxWaitTime: string;
  instantBookingInterest: string;
  missingInfoNote: string;
  origin: string;
}

export type ValidationSubmission = AgencyValidationPayload | TouristValidationPayload;

const STORAGE_KEY = 'altoque_validation_responses_v1';

export function getStoredValidationEntries(): ValidationSubmission[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function submitValidationEntry(entry: ValidationSubmission): Promise<{
  savedLocally: boolean;
  sentToWebhook: boolean;
}> {
  let savedLocally = false;
  try {
    const current = getStoredValidationEntries();
    current.unshift(entry);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    savedLocally = true;
  } catch {
    savedLocally = false;
  }

  const webhookUrl = import.meta.env.VITE_SHEETS_WEBHOOK_URL as string | undefined;
  let sentToWebhook = false;

  if (webhookUrl && webhookUrl.trim().length > 0) {
    try {
      await fetch(webhookUrl.trim(), {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(entry),
      });
      sentToWebhook = true;
    } catch {
      sentToWebhook = false;
    }
  }

  return { savedLocally, sentToWebhook };
}

export function downloadValidationCsv(entries: ValidationSubmission[]): void {
  const headers = [
    'role',
    'createdAt',
    'agencyName',
    'city',
    'whatsapp',
    'pains',
    'dailyInquiries',
    'netPricePrivacyImportance',
    'pilotInterest',
    'botImprovementNote',
    'frustrations',
    'maxWaitTime',
    'instantBookingInterest',
    'missingInfoNote',
    'origin',
  ];

  const escapeCell = (val: unknown) => {
    const str = Array.isArray(val) ? val.join(' | ') : String(val ?? '');
    return `"${str.replace(/"/g, '""')}"`;
  };

  const rows = entries.map((item) =>
    headers
      .map((key) => escapeCell((item as unknown as Record<string, unknown>)[key]))
      .join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `altoque-validacion-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
