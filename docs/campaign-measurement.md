# Campaign measurement (UP-6)

## Campaign links

Use the deployed consultation route with one generic source parameter:
- Instagram: https://urmilaphysiocare.com/consultation?utm_source=instagram
- Facebook: https://urmilaphysiocare.com/consultation?utm_source=facebook

Never put patient names, phone numbers, diagnoses or audience identifiers in campaign URLs. The application reads only the exact allowlisted source label at form submission. It does not persist the raw query, click IDs, identifiers, or a cross-page attribution cookie. Normal website forms are classified as website; untagged or invalid campaign traffic is campaign_unattributed.

## Count confirmed enquiries

After the existing booking storage webhook returns HTTP success and the exact confirmation body, the server writes a fixed JSON log message: event=confirmed_enquiry, source=instagram/facebook/website/campaign_unattributed, version=1. The event has no patient or request fields. Booking storage and email payloads are unchanged. Measurement failure does not fail a saved booking.

In the owner-controlled hosting log console, count matching confirmed_enquiry messages by source and reporting period. Export only aggregate totals, not raw logs. Restrict log access, check host log retention, disable unnecessary request/query logging where configurable, and review hosting metadata and privacy obligations before production use. Host logs may contain separate request metadata or be ephemeral; no persistent analytics database or dashboard is introduced.

## Weekly reporting

Use the same date range and timezone in the ad account and hosting logs. Record platform spend, link clicks and confirmed attributed form submissions. Cost per attributed enquiry = spend / confirmed attributed enquiries. Attributed form enquiry rate = confirmed attributed enquiries / link clicks. If denominator is zero report N/A. Report unattributed and website totals separately. Count actual phone/WhatsApp enquiries manually and do not equate clicks with leads.

Attribution is approximate: source labels can be spoofed or lost through navigation, and repeated successful submissions may count separately. No individual ad matching, deduplication, attribution window, view-through tracking or Meta conversion optimization is provided. Do not upload patient records or individual enquiry events to advertising platforms. Confirm live booking delivery using a controlled non-patient test and check log retention before spending money.

## Verification

Run npm run test:campaign (Node 22.6+ with type stripping, or the project's Node 24 environment), npm run lint, npm run build. These tests cover label parsing and event data minimization, not the live webhook.
