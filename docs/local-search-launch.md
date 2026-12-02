# Local search launch

## Google Business Profile
Owner-provided reference: https://share.google/FHB77wHiPu0qKYGIK (destination not independently resolved). Confirm the correct listing and direct public Maps URL before adding it to website schema. Do not create a duplicate. Open https://business.google.com/ as owner, select the existing listing, and complete Google's verification if needed. Use real name Urmila PhysioCare, accurate available physiotherapy category, +91 89484 51008, and verified hours (Mon-Sat 9 AM-8 PM if still accurate). Home visits only: hide any non-customer-facing address and set actual Gorakhpur service coverage. Use real photos with consent. Home visit charges remain private; initial phone consultation is free. Request honest reviews without incentives or selective solicitation. Never reveal patient status or clinical details in replies.

Suggested description (clinician approval required): Urmila PhysioCare provides home physiotherapy and rehabilitation in Gorakhpur, Uttar Pradesh. Dr. Aman Mishra (BPT) offers assessment-led care for back and neck pain, joint mobility, stroke rehabilitation and post-surgical rehabilitation. Contact us to discuss home visit suitability and availability.

## Search Console
Open https://search.google.com/search-console/ with owner account. Select or add domain urmilaphysiocare.com and verify with the DNS record provided by Google. Alternatively, for a URL-prefix property use the HTML meta token via NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION and redeploy. Do not modify DNS or account credentials without authorization.

## Canonical host
Source uses https://urmilaphysiocare.com but public fetch resolved to https://www.urmilaphysiocare.com/. Verify live redirect and canonical headers. Either retain www and migrate ALL canonical, JSON-LD, sitemap and robots references consistently, or configure host to redirect www to apex and retain source URLs. Do not change only some references. Keep paths and query strings. This task does not change hosting or DNS. Update GBP website to final canonical host.

## Indexing
Submit final canonical host /sitemap.xml in Search Console. Existing sitemap has 14 organic URLs: homepage, booking, services, about, coverage and nine service pages. Campaign /consultation is noindex and excluded; keep crawlable. Inspect homepage, services, Gorakhpur, about and key service URLs; request indexing after deployment. Indexing/rankings are not guaranteed.

## Reporting and gates
Review Search Console impressions, clicks and search terms weekly; compare GBP performance if available and actual confirmed enquiries separately. Use aggregate metrics only, never patient data. See docs/campaign-measurement.md and docs/production-readiness.md. Verify clinician approval, live booking, responsive browser checks, Lighthouse, deployment and canonical redirects before advertising. Main working copy was dirty at task start; preserve local changes before integration.

## Official references
https://support.google.com/business/answer/2853879
https://support.google.com/business/answer/3038177
https://support.google.com/business/answer/7107242
https://support.google.com/business/answer/3474122
https://support.google.com/webmasters/answer/9008080
https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
