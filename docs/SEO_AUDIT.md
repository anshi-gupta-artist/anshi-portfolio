# SEO Audit

## Scope
Audit date: 2026-12-14. Existing React + Vite application, public assets, Firebase Hosting configuration and site content were reviewed.

## Findings

| Severity | Finding | Why it matters | Resolution | Status |
|---|---|---|---|---|
| High | Metadata was fixed to the Firebase subdomain | Canonical, social and search metadata could compete with the future custom domain | Added reusable route metadata and retained the Firebase subdomain until the custom domain is verified | Implemented |
| High | SPA routes had no route-specific metadata | Search engines could only see generic index metadata for service URLs | Added React metadata for homepage and five service routes | Implemented |
| High | Sitemap contained only the homepage | Search engines were not directed to important crawlable routes | Added all intended indexable service routes | Implemented |
| High | Firebase catch-all rewrite hid unknown-route behavior | Unknown URLs could appear as successful SPA pages instead of returning 404 | Replaced the catch-all rewrite with explicit public routes and a 404 document | Implemented |
| Medium | Homepage H1 did not express the primary service | The strongest Bhopal commercial intent was not represented in the primary heading | Updated the hero H1 to lead with Anshi Gupta and Wedding Choreographer | Implemented |
| Medium | Structured data was limited to Person and Service nodes | Website entity context was incomplete | Added WebSite JSON-LD | Implemented |
| Medium | Hero image lacked a descriptive alt value | The most prominent image did not provide complete accessible context | Connected the existing hero imageAlt field to the image | Implemented |
| Medium | Route navigation could not return to homepage sections | Route users could encounter dead-end anchor links | Updated wordmarks and desktop/mobile navigation for route-aware section links | Implemented |
| Medium | Images lacked explicit dimensions in key above-the-fold areas | Missing intrinsic dimensions can increase layout shift | Added width and height support and dimensions for the hero and about images | Implemented |
| Medium | Google custom domain remains unconfirmed | Premature canonical changes could create domain conflicts | Documented a final domain switch step for owner verification | Pending owner action |

## React/Vite Crawlability
The application is a client-rendered SPA. Important content is rendered after JavaScript. Google can generally execute JavaScript, but social crawlers and some crawlers may receive generic shell metadata. A least-disruptive static prerender is recommended after route and content approval if indexing evidence shows the route pages are not being discovered or rendered consistently.

## Assets
The public image directory contains real and approved site assets where supplied. The hero is now an actual local image. Large celebrity JPEGs (over 1 MB in several cases) may benefit from WebP/AVIF conversion and resizing, but original files should not be deleted or renamed until replacements are verified.

## Remaining Manual Items
- Confirm that `choreographybyanshi.com` is connected and serving HTTPS.
- Confirm an exact canonical host (`www` or no `www`) before changing the canonical domain.
- Supply real opening hours, physical address or confirmed service-area address only if the owner wants a local business schema.
- Add Google analytics only after configuration and consent requirements are approved.
