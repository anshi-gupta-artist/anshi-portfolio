# Final SEO Quality Audit

Audit date: 2026-12-14

## FAQ and AI-search implementation

The homepage and all 12 landing/service routes now contain visible, route-specific FAQ content.

Implementation checks:
- Native `<details>/<summary>` accordions provide keyboard-accessible expansion.
- FAQ answers remain in the rendered DOM and are not hidden with CSS or JavaScript-only text.
- City FAQ questions are unique across all six city pages.
- No FAQ invents prices, schedules, awards, rankings, experience, reviews or offices.
- FAQPage JSON-LD is emitted at build time and matches visible FAQ text.
- Existing Person, WebSite, Service and BreadcrumbList JSON-LD remains intact.

Actual tests:
- 4 FAQ implementation tests passed.
- 13 sitemap URLs parsed.
- 12 landing-route FAQPage blocks parsed.
- 1 homepage FAQPage block parsed.
- Mobile browser automation was not available, so responsive FAQ layout was not executed in a browser.

## Executive result

The implementation is technically coherent and ready for local deployment after the owner completes custom-domain, account and business-information setup. The audit found no remaining thin or duplicate city pages, and no unsupported private-office claims.

No Google ranking or indexing result is claimed. Lighthouse and deployed HTTPS validation require access that was not available in this workspace.

## Route inventory

The sitemap contains 13 URLs: the homepage plus 12 indexable landing/service pages.

| Route | Primary intent | Status |
|---|---|---|
| `/` | Anshi Gupta and Bhopal wedding choreography | Published |
| `/choreographer-bhopal/` | Bhopal choreographer and regional service coverage | Published |
| `/choreographer-indore/` | Indore event choreography | Published |
| `/choreographer-gwalior/` | Gwalior event choreography | Published |
| `/choreographer-vidisha/` | Vidisha event choreography | Published |
| `/choreographer-jhansi/` | Jhansi event choreography | Published |
| `/choreographer-niwari/` | Niwari event choreography | Published |
| `/wedding-choreographer-bhopal/` | Bhopal wedding choreography | Published |
| `/sangeet-choreographer-bhopal/` | Bhopal Sangeet choreography | Published |
| `/haldi-mehendi-choreography/` | Haldi and Mehendi choreography | Published |
| `/school-event-choreographer/` | School and college event choreography | Published |
| `/bride-groom-entry-choreography/` | Bride/groom entry choreography | Published |
| `/dance-classes-bhopal/` | Bhopal regular dance classes/private lessons | Published |

## Page-by-page audit

| Page | Title/meta | H1/copy | Canonical/OG | JSON-LD | Internal CTA |
|---|---|---|---|---|---|
| Homepage | Unique title and description | Clear Bhopal wedding intent and homepage H1 | Firebase temporary canonical until domain verification | Person, Service, WebSite graph | Contact and homepage services |
| Bhopal city | Unique city title/meta | Clear city H1 and Bhopal service sections | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email plus related pages |
| Indore city | Unique city title/meta | Unique Indore booking/travel copy | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email plus related pages |
| Gwalior city | Unique city title/meta | Unique Gwalior wedding/institutional copy | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email plus related pages |
| Vidisha city | Unique city title/meta | Unique Vidisha wedding/institutional copy | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email plus related pages |
| Jhansi city | Unique city title/meta | Unique Jhansi and Uttar Pradesh copy | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email plus related pages |
| Niwari city | Unique city title/meta | Unique Niwari institutional/travel copy | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email plus related pages |
| Wedding | Unique title/meta | Wedding/couple/family H1 and sections | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email and related links |
| Sangeet | Unique title/meta | Sangeet/family/couple H1 and sections | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email and related links |
| Haldi/Mehendi | Unique title/meta | Combined pre-wedding H1 and relevant sections | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email and related links |
| School/college | Unique title/meta | Institutional event H1 and sections | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email and related links |
| Bride/groom entry | Unique title/meta | Entry-specific H1 and useful planning sections | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email and related links |
| Dance classes | Unique title/meta | Bhopal regular/private lesson H1 and availability copy | Route canonical and social tags | BreadcrumbList + Service | WhatsApp/email and related links |

## Duplicate content findings

All city pages now have route-specific introductions, booking context and FAQ questions. They share the expected service taxonomy, but no city page uses identical FAQ answers or a city-name-only paragraph replacement.

The Bhopal page gives locality coverage by listing genuine target areas without claiming an office in any of them.

No fake venue, customer, review, event record or office claim was found.

## Keyword-to-page mapping

| Primary keyword intent | Canonical page |
|---|---|
| choreographer in Bhopal / Anshi Gupta brand | `/choreographer-bhopal/` and `/` |
| wedding choreographer in Bhopal | `/wedding-choreographer-bhopal/` |
| sangeet choreographer in Bhopal | `/sangeet-choreographer-bhopal/` |
| haldi and mehendi choreography | `/haldi-mehendi-choreography/` |
| school/college annual function choreography | `/school-event-choreographer/` |
| bride/groom wedding entry choreography | `/bride-groom-entry-choreography/` |
| dance classes/private lessons Bhopal | `/dance-classes-bhopal/` |
| choreographer in Indore | `/choreographer-indore/` |
| choreographer in Gwalior | `/choreographer-gwalior/` |
| choreographer in Vidisha | `/choreographer-vidisha/` |
| choreographer in Jhansi | `/choreographer-jhansi/` |
| choreographer in Niwari | `/choreographer-niwari/` |

No monthly volume or keyword difficulty is claimed. Google Ads competition and organic ranking difficulty are not substituted for one another.

## Technical validation

Passed:
- Production build
- Oxlint
- Sitemap XML parse
- 13 sitemap entries including homepage
- 12 route HTML directories
- 24 route JSON-LD blocks: BreadcrumbList and Service for each landing route
- Firebase Hosting emulator for all 12 landing routes plus homepage
- Unknown-route HTTP 404
- Trailing-slash route configuration and 301 rules
- Internal related-page links use trailing-slash canonical routes

The Firebase emulator still served no-trailing-slash URL variants as 200 instead of independently proving deployed 301 redirects. The 301 rules exist in `firebase.json`, but deployed redirect behavior must be verified after deployment.

## React SEO finding

The site remains a React/Vite SPA with build-time metadata shells for route HTML. Visible route content is rendered by JavaScript. This is suitable for a moderate implementation, but full crawler independence is not guaranteed.

Static route metadata and Service/Breadcrumb JSON-LD are now emitted at build time. Full visible-content prerendering should be considered if Google Search Console URL Inspection shows route content is not being rendered consistently.

## Custom domain and hosting

Canonical, sitemap and social metadata currently use `https://anshi-portfolio.web.app/`. This is internally consistent but temporary.

Before deployment to the custom domain:
- Confirm `choreographybyanshi.com` is connected to the Firebase project.
- Confirm HTTPS.
- Confirm the canonical host form.
- Update `siteUrl`, homepage metadata, sitemap, robots, JSON-LD and route build script together.
- Add or verify Firebase subdomain-to-custom-domain redirect rules.
- Recheck no-trailing-slash redirects on deployed hosting.

No DNS, deployment or push was performed.

## Performance and Lighthouse

No Lighthouse score is reported.

Lighthouse was unavailable because no Chrome/Edge executable was detected and Lighthouse was not available on PATH.

To execute it later:
1. Install Chrome or Edge.
2. Run `npx lighthouse http://127.0.0.1:4173/ --view --preset=mobile`.
3. Repeat for representative city, service and class routes.
4. Record measured LCP, INP, CLS and other reports rather than estimates.

Existing performance considerations:
- Below-the-fold media and service videos use lazy/loading strategies.
- The 460 KB range JavaScript bundle is the largest likely initial transfer concern.
- Several gallery JPEG assets exceed 1 MB and may affect mobile rendering.
- Google Fonts use a print-media deferred loading pattern.
- Hero and about images have width/height support.
- Full asset conversion to WebP/AVIF can be done without deleting originals.

## Business accuracy

Verified:
- Primary base: Bhopal
- Event bookings: Bhopal, Indore, Gwalior, Vidisha, Jhansi and Niwari
- Services: Wedding, Sangeet, Haldi, Mehendi, school events, college events and bride/groom entries
- Dance teaching: Regular classes and private lessons, primarily Bhopal

Not invented:
- Physical offices outside Bhopal
- Prices or class schedules
- Reviews or ratings
- Event counts or awards
- Customer stories
- Opening hours or coordinates

## Remaining owner actions

1. Confirm custom-domain DNS and HTTPS.
2. Decide the final canonical host without `www` or with `www`.
3. Configure Google Search Console domain property.
4. Submit the final sitemap.
5. Inspect representative URLs.
6. Configure Google Analytics 4 only if consent and owner approval exist.
7. Configure Google Business Profile with real service areas and a genuine address policy.
8. Supply current class availability if the owner wants timing or fees added.
9. Supply verified performance evidence before adding local customer/venue claims.

## Deployment blockers

No code defect currently blocks the production build or Firebase emulator.

Deployment should remain on hold until:
- Custom domain and HTTPS are confirmed.
- Canonical host is finalized.
- Firebase domain redirects and sitemap host are updated together.
- Any unverified contact endpoint behavior is configured and tested.
