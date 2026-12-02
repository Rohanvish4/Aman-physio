export type EnquirySource = 'website' | 'instagram' | 'facebook' | 'campaign_unattributed';

// Only fixed labels are accepted. Never persist raw query strings or click IDs.
export function campaignSourceFromQuery(query: string): EnquirySource {
  const values = new URLSearchParams(query).getAll('utm_source');
  if (values.length !== 1) return 'campaign_unattributed';
  if (values[0] === 'instagram' || values[0] === 'facebook') return values[0];
  return 'campaign_unattributed';
}

export function normalizeEnquirySource(value: unknown): EnquirySource {
  switch (value) {
    case 'instagram':
    case 'facebook':
    case 'campaign_unattributed':
    case 'website':
      return value;
    default:
      return 'website';
  }
}

// Never accept arbitrary event attributes, patient data or request metadata.
export function confirmedEnquiryEvent(source: unknown): string {
  return JSON.stringify({
    event: 'confirmed_enquiry',
    source: normalizeEnquirySource(source),
    version: 1,
  });
}
