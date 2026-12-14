# Pre-Deployment Checklist

Audit date: 2026-12-14

## Completed code checks

- [x] Production build completed successfully.
- [x] Lint completed successfully.
- [x] Homepage and 12 landing/service routes have route-specific code entries.
- [x] 13 sitemap entries are present: one homepage plus 12 indexable routes.
- [x] Canonical URLs use the same temporary Firebase host consistently.
- [x] Homepage and route metadata are unique.
- [x] Homepage intent is brand/portfolio-led.
- [x] Bhopal city intent targets choreographer and local service coverage.
- [x] Wedding route targets wedding choreography in Bhopal.
- [x] Build-time title, description, canonical, Open Graph and Twitter metadata are generated.
- [x] Build-time BreadcrumbList and Service JSON-LD are generated for 12 routes.
- [x] Homepage Person, WebSite and Service structured data is present.
- [x] Class Service JSON-LD is restricted to Bhopal.
- [x] City pages do not claim local offices or studios.
- [x] Private and regular dance offerings are primarily documented for Bhopal.
- [x] Firebase 404 behavior was checked in the emulator.
- [x] Unknown routes returned HTTP 404 in the emulator.
- [x] Internal landing-page links use trailing-slash paths.
- [x] Existing verified email is `artistanshigupta98@gmail.com`.
- [x] Existing verified WhatsApp/phone number is `9575464156`.
- [x] No placeholder contact details were found.

## Contact verification

Verified from source:
- Email links use `artistanshigupta98@gmail.com`.
- WhatsApp links use `9575464156`.
- The contact form posts to the existing FormSubmit recipient.
- Activation/error behavior is retained and no fabricated success confirmation was added.

Still requires owner verification:
- Confirm the WhatsApp number can receive the existing enquiry text.
- Confirm FormSubmit recipient activation and real delivery.
- Confirm the displayed phone number is the desired public contact number.

## Custom-domain tasks

Before deployment:
- [ ] Confirm `choreographybyanshi.com` is connected in Firebase Hosting.
- [ ] Confirm HTTPS certificate status.
- [ ] Confirm whether the canonical host includes `www`.
- [ ] Update `siteUrl`, index metadata, sitemap, robots, route build script and JSON-LD together.
- [ ] Add or verify redirects from the Firebase subdomain to the custom domain.
- [ ] Confirm redirects preserve paths and do not create chains.
- [ ] Recheck every sitemap URL over the live HTTPS domain.

## Google Search Console setup

- [ ] Create the final Domain or URL-prefix property.
- [ ] Complete DNS TXT verification only with owner account access.
- [ ] Submit `/sitemap.xml`.
- [ ] Inspect the homepage and representative service/city URLs.
- [ ] Request indexing only after live canonical URLs are confirmed.
- [ ] Monitor coverage, enhancement and page-indexing reports.
- [ ] Do not claim indexing or rankings until Search Console evidence is available.

## Analytics

- [ ] No analytics script is currently configured.
- [ ] Configure GA4 only if the owner approves tracking and consent requirements.
- [ ] Do not add a tracking ID until the real property ID is verified.

## Performance and mobile testing

- [ ] Lighthouse was not executed because Chrome/Edge and Lighthouse were unavailable.
- [ ] Mobile viewport automation was not executed.
- [ ] Test 360 px, 390 px, 430 px, 768 px, 1024 px and 1440 px live.
- [ ] Measure LCP, INP and CLS only through an executed Lighthouse or PageSpeed run.
- [ ] Inspect the real custom-domain build for horizontal overflow and broken images.
- [ ] Convert large JPEG assets to responsive WebP/AVIF if the asset budget is approved.

## Deployment hold

Do not deploy or push until the custom-domain HTTPS and canonical host are confirmed.

No deployment, DNS edit, Firebase project change or GitHub workflow change was made during this cleanup.
