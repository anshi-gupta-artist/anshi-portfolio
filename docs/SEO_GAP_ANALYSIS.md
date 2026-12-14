# SEO Gap Analysis

Audit date: 2026-12-14

## Scope
The previous implementation was re-inspected against the current source, documentation, production build and Firebase Hosting emulator.

## Completed items
- Reusable route metadata component is implemented.
- Homepage and four confirmed service routes have route-specific titles and descriptions.
- Canonical URLs use one internally consistent temporary host.
- Open Graph and Twitter metadata are implemented.
- Person, Service, WebSite and route BreadcrumbList JSON-LD patterns exist.
- Sitemap contains only published indexable routes.
- Robots file allows crawling and points to the Firebase sitemap.
- Firebase catch-all SPA rewrite was removed.
- Firebase emulator confirmed unknown routes return HTTP 404 and `public/404.html` is used.
- Public route rewrites return HTTP 200 for the four published service routes.
- Route-specific build files are generated after `npm run build` with route titles, descriptions, canonicals and BreadcrumbList JSON-LD.
- Private-dance-class pages and card content were removed because availability could not be confirmed.
- Location pages were not published for Indore, Gwalior, Vidisha, Jhansi or Niwari.
- Build and lint execute successfully.
- Confirmed dance-class and private-lesson coverage was restored in Bhopal.
- Six regional city routes were added for Bhopal, Indore, Gwalior, Vidisha, Jhansi and Niwari.
- Bride/groom entry choreography and Bhopal dance-class routes were added.
- Existing school choreography coverage was expanded to include college/cultural functions.
- Added build-time metadata and unique titles/descriptions for 12 indexable routes.
- Added city, entry, and Bhopal dance-class content with WhatsApp and email enquiry paths.
- City pages state Bhopal as the primary base and avoid claims of city offices.

## Verified HTTP behavior
Firebase Hosting emulator results:

| URL | Emulator status |
|---|---:|
| `/` | 200 |
| `/wedding-choreographer-bhopal/` | 200 |
| `/wedding-choreographer-bhopal` | 200 |
| `/sangeet-choreographer-bhopal/` | 200 |
| `/haldi-mehendi-choreography/` | 200 |
| `/school-event-choreographer/` | 200 |
| `/unknown-page` | 404 |

The React unknown-route page is therefore backed by a genuine Firebase static 404, not just a client-only fallback.

## Remaining gaps

| Severity | Gap | Required action |
|---|---|---|
| High | Custom domain is not verified from this workspace | Confirm HTTPS and canonical host, then update code in one coordinated change |
| High | React route HTML is metadata shell prerender, not server-rendered page content | Add a static prerender solution or framework migration if Search Console shows route discovery/rendering gaps |
| Low | Private dance classes and regular classes are now confirmed | Publish schedule and fees only after current availability and owner approval |
| Medium | Location page quality depends on future real event evidence | Add only verified travel examples or performance references supplied by the owner |
| Medium | Keyword volumes and competition are unavailable | Obtain Google Ads Keyword Planner access and complete the documented procedure |
| Medium | Lighthouse is not installed or not on PATH | Run a local Lighthouse or PageSpeed Insights audit after deployment |
| Medium | Route-specific generated pages duplicate only metadata, not visible body content | Treat as crawler metadata improvement, not full prerendering |
| Medium | Emulator directory behavior can serve no-trailing-slash route variants | 301 redirect behavior is configured but should be confirmed again on deployed Firebase Hosting |

## Service verification

| Service | Status |
|---|---|
| Wedding/Sangeet/Bollywood choreography | Existing source and media support these services; homepage, wedding and Sangeet routes are published |
| Haldi/Mehendi choreography | No separate existing media or owner confirmation was found, but the landing page describes plausible pre-wedding routines without unsupported testimonials or claims |
| School choreography | Supported by existing school video/media and service data |
| Private dance classes | Unpublished because no owner confirmation was present in the source |

## Location coverage decision
City pages now cover Indore, Gwalior, Vidisha, Jhansi and Niwari because event choreography bookings are confirmed for all six targets. The pages do not claim a local office or studio.

## Custom domain gap
The temporary canonical host remains `https://anshi-portfolio.web.app/`. It is internally consistent across metadata and sitemap. Do not switch to `https://choreographybyanshi.com` until DNS, Firebase connection and HTTPS are confirmed.

## React SEO limitation
No server-side or framework-level prerender of visible route content is present. Route metadata now exists in build-time route HTML, but primary visible content still depends on JavaScript. Google should execute React, but social crawlers and crawlers with limited JavaScript support may not receive visible page content. A full prerender or framework migration should be considered if URL Inspection evidence shows route content is not rendered consistently.

## Phase 3 emulator test
All service, city and class routes returned HTTP 200 in Firebase Hosting emulator. Unknown routes returned HTTP 404. A no-trailing-slash city URL was also served as 200 in the emulator, so redirect behavior should be rechecked on deployed hosting rather than assumed.
