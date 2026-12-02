# Production readiness checklist

## Automated checks
Run npm test, npm run lint, npm run build using the project's Node 24 environment. Booking tests use synthetic data and mocked transport; no real webhook is called. The API limits JSON to 16 KiB, validates fields and waits up to 12 seconds for storage confirmation. A timeout may occur after storage has committed; call before retrying. UI prevents simultaneous submissions within one mounted form, not cross-device duplicates. SMTP has connection/greeting/socket timeouts, not a hard total deadline. Production needs abuse controls at the hosting layer and a reviewed deduplication strategy.

## Before publishing or advertising
- Have the treating physiotherapist confirm credentials, claims, service list, localities, images and consent, hours, and free initial phone consultation.
- Confirm domain canonical/redirect behavior and HTTPS; check the actual response headers at the host.
- In a controlled deployment, verify mobile/desktop layout, keyboard focus and menu, form anchor, green WhatsApp and phone links, error and success feedback, 404, service navigation, and consultation noindex. Do not submit genuine patient data during tests.
- With owner authorization, submit a clearly marked synthetic booking using a controlled contact number; verify exact webhook confirmation, one Google Sheets record, email notification if configured and one sanitized attribution event. Remove the test record afterwards. If storage returns a different confirmation body, verify the Apps Script contract rather than weakening confirmation.
- Review access controls, privacy notice, retention/deletion, and hosting log metadata. Keep patient data out of ad platforms. No third-party analytics or session replay.
- Run Lighthouse on deployed homepage and consultation at mobile size; check LCP, INP, CLS, accessible contrast and no horizontal overflow. No performance scores are asserted until measured.
- Check provider rate limits, spam protection, operational alerts and rollback plan. Verify actual hosting runtime supports Node 22.6+ for the test script; Node 24 is preferred.
- Submit sitemap and verify indexing in Search Console after deployment. Do not launch ads until booking smoke test succeeds.

The AppForge browser session requires an owner-approved project-scoped credential and loopback origin. Build output is not browser evidence.
