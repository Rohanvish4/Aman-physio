import assert from 'node:assert/strict';
import { test } from 'node:test';
import { campaignSourceFromQuery, normalizeEnquirySource, confirmedEnquiryEvent } from './campaign-attribution.ts';

test('recognizes only exact generic social source labels', () => {
  assert.equal(campaignSourceFromQuery('?utm_source=instagram'), 'instagram');
  assert.equal(campaignSourceFromQuery('?utm_source=facebook&fbclid=discard-me'), 'facebook');
  for (const query of ['', '?utm_source=other', '?utm_source=Instagram', '?utm_source=instagram&utm_source=facebook', '?utm_source=instagram&utm_source=instagram', '?utm_source=alice%40example.com']) {
    assert.equal(campaignSourceFromQuery(query), 'campaign_unattributed');
  }
});

test('server normalizes untrusted values to a fixed source', () => {
  for (const value of [undefined, null, 123, {}, ['instagram'], '__proto__', 'instagram\nextra', 'patient@example.com']) {
    assert.equal(normalizeEnquirySource(value), 'website');
  }
  for (const source of ['website', 'instagram', 'facebook', 'campaign_unattributed']) {
    assert.equal(normalizeEnquirySource(source), source);
  }
});

test('event has only the fixed schema and never echoes untrusted input', () => {
  assert.deepEqual(JSON.parse(confirmedEnquiryEvent('instagram')), { event: 'confirmed_enquiry', source: 'instagram', version: 1 });
  assert.deepEqual(JSON.parse(confirmedEnquiryEvent({ phone: 'example', condition: 'example' })), { event: 'confirmed_enquiry', source: 'website', version: 1 });
  assert.ok(!confirmedEnquiryEvent('private@example.com').includes('private@example.com'));
});
