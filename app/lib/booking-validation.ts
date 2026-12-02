export const MAX_BOOKING_BYTES = 16 * 1024;
export type BookingPayload = { name: string; phone: string; condition: string; address?: string; message?: string };
type Parsed = { ok: true; data: BookingPayload & { enquirySource: unknown } } | { ok: false; status: number; error: string };
const invalid = (status: number, error: string): Parsed => ({ ok: false, status, error });

export async function readBookingRequest(request: Request): Promise<Parsed> {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return invalid(415, 'JSON is required.');
  const length = request.headers.get('content-length');
  if (length && Number(length) > MAX_BOOKING_BYTES) return invalid(413, 'Request is too large.');
  const reader = request.body?.getReader();
  if (!reader) return invalid(400, 'Invalid request.');
  let total = 0;
  let raw = '';
  const decoder = new TextDecoder('utf-8', { fatal: true });
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BOOKING_BYTES) {
        void reader.cancel().catch(() => {});
        return invalid(413, 'Request is too large.');
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    const body = JSON.parse(raw);
    if (!body || typeof body !== 'object' || Array.isArray(body)) return invalid(400, 'Invalid request.');
    const { name, phone, condition, address, message, enquirySource } = body;
    const required = (value: unknown, max: number): value is string => typeof value === 'string' && value.trim().length > 0 && value.length <= max;
    const optional = (value: unknown, max: number) => value == null || (typeof value === 'string' && value.length <= max);
    if (!required(name, 100) || typeof phone !== 'string' || !/^[0-9]{10}$/.test(phone) || !required(condition, 100) || !optional(address, 500) || !optional(message, 1000)) return invalid(400, 'Check name, phone, condition and optional field lengths.');
    return { ok: true, data: { name: name.trim(), phone, condition: condition.trim(), address: typeof address === 'string' ? address : undefined, message: typeof message === 'string' ? message : undefined, enquirySource } };
  } catch {
    return invalid(400, 'Invalid JSON request.');
  } finally {
    reader.releaseLock();
  }
}

// Exact storage confirmation; no automatic retries to avoid duplicate records.
export async function submitBookingToWebhook(url: string, payload: BookingPayload, fetcher: typeof fetch = fetch, timeoutMs = 12000): Promise<boolean> {
  try {
    const response = await fetcher(url, {
      method: 'POST',
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(timeoutMs),
    });
    return response.ok && (await response.text()).trim() === 'Success';
  } catch {
    return false;
  }
}
