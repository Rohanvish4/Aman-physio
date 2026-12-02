import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readBookingRequest, submitBookingToWebhook, MAX_BOOKING_BYTES } from './booking-validation.ts';

const valid = { name: 'Synthetic test', phone: '0000000000', condition: 'Other' };
const request = (body, headers = { 'content-type': 'application/json' }) => new Request('https://example.invalid/api/booking', { method: 'POST', body, headers });
test('accepts valid input and ignores extra fields', async () => {
  const parsed = await readBookingRequest(request(JSON.stringify({ ...valid, unexpected: 'discard', enquirySource: 'instagram' })));
  assert.equal(parsed.ok, true);
  assert.equal(parsed.data.name, valid.name);
  assert.equal(parsed.data.unexpected, undefined);
});
test('rejects malformed JSON, wrong media type and invalid fields', async () => {
  assert.equal((await readBookingRequest(request('{'))).status, 400);
  assert.equal((await readBookingRequest(request('{}', {}))).status, 415);
  for (const body of [null, [], { ...valid, phone: '123' }, { ...valid, name: ' ' }, { ...valid, address: 'x'.repeat(501) }, { ...valid, message: 'x'.repeat(1001) }]) {
    assert.equal((await readBookingRequest(request(JSON.stringify(body)))).status, 400);
  }
});
test('rejects oversized body even without content-length', async () => {
  assert.equal((await readBookingRequest(request('x'.repeat(MAX_BOOKING_BYTES + 1)))).status, 413);
  assert.equal((await readBookingRequest(request('{}', { 'content-type': 'application/json', 'content-length': String(MAX_BOOKING_BYTES + 1) }))).status, 413);
});
test('webhook requires both HTTP success and exact confirmation', async () => {
  let calls = 0;
  const mock = (status, body) => async (_url, options) => {
    calls++;
    assert.deepEqual(JSON.parse(options.body), valid);
    assert.ok(options.signal instanceof AbortSignal);
    return new Response(body, { status });
  };
  assert.equal(await submitBookingToWebhook('https://example.invalid', valid, mock(200, 'Success\n')), true);
  assert.equal(await submitBookingToWebhook('https://example.invalid', valid, mock(200, 'Error')), false);
  assert.equal(await submitBookingToWebhook('https://example.invalid', valid, mock(500, 'Success')), false);
  assert.equal(calls, 3);
  assert.equal(await submitBookingToWebhook('https://example.invalid', valid, async () => { throw new Error('mock network failure'); }), false);
});
