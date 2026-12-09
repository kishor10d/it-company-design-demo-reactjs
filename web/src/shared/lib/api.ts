import type { ContactApiResponse, ContactFormValues } from '@rana/shared';

/** Base URL of the Express API (see web/.env.example). */
export const API_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:5000').replace(/\/$/, '');

export async function postContact(values: ContactFormValues, signal?: AbortSignal): Promise<ContactApiResponse> {
  try {
    const res = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
      signal,
    });
    const data = (await res.json().catch(() => null)) as ContactApiResponse | null;
    if (data && typeof data.ok === 'boolean') return data;
    return { ok: false, message: `Unexpected response from server (${res.status}).` };
  } catch {
    return { ok: false, message: 'Could not reach the server. Please check your connection and try again.' };
  }
}
