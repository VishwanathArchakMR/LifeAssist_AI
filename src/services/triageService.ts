import { mockResponses, defaultResponse, type TriageResponse } from '../data/mockTriageResponse';

const WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || '';

export interface TriageRequest {
  transcript: string;
  typedMessage: string;
  userLocation?: { lat: number; lng: number } | null;
  networkStatus?: string;
  userProfile?: {
    name?: string;
    age?: number;
    conditions?: string[];
  } | null;
}

function matchEmergencyType(text: string): string | null {
  const lower = text.toLowerCase();
  if (lower.includes('chest') || lower.includes('heart') || lower.includes('cardiac')) return 'chest-pain';
  if (lower.includes('breath') || lower.includes('asthma') || lower.includes('choking')) return 'breathing-problem';
  if (lower.includes('injur') || lower.includes('accident') || lower.includes('fall') || lower.includes('fracture'))
    return 'injury-accident';
  if (lower.includes('bleed') || lower.includes('cut') || lower.includes('wound') || lower.includes('hemorrhag'))
    return 'bleeding';
  return null;
}

export async function sendTriageRequest(request: TriageRequest): Promise<TriageResponse> {
  const combinedText = `${request.transcript} ${request.typedMessage}`.trim();

  if (WEBHOOK_URL) {
    try {
      const response = await fetch(`${WEBHOOK_URL}/triage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });
      if (response.ok) {
        return await response.json();
      }
    } catch {
      // Fall through to mock
    }
  }

  // Simulate network delay for mock
  await new Promise((r) => setTimeout(r, 1200));

  const emergencyType = matchEmergencyType(combinedText);
  if (emergencyType && mockResponses[emergencyType]) {
    return mockResponses[emergencyType];
  }

  return { ...defaultResponse, summary: combinedText ? `Reported: "${combinedText.slice(0, 80)}"` : defaultResponse.summary };
}
