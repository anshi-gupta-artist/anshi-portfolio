# Google Search Console Guide

## Domain setup
Once `choreographybyanshi.com` is connected to Firebase Hosting and HTTPS is confirmed:
1. Add a **Domain** property for `choreographybyanshi.com` in Google Search Console.
2. Complete the DNS TXT verification method when the owner has access.
3. Keep the Firebase subdomain removed or redirected from indexing once the canonical host is final.
4. Change `siteUrl`, canonical metadata, sitemap and robots references in the code together.

Do not add or commit verification tokens to source control.

## Sitemap submission
Submit `/sitemap.xml` after the custom domain is live. The sitemap currently uses the confirmed Firebase subdomain until the custom domain is verified.

## Monitoring
- Inspect the homepage and all five service URLs.
- Check **Page indexing** for excluded or duplicate URLs.
- Submit index requests for important URLs only after the final canonical host is live.
- Review Core Web Vitals and Mobile Usability reports.
- Monitor search queries to refine the keyword page mapping after real data becomes available.
- Do not rely on local build success to claim rankings or indexing.

## Final indexing sequence
1. Confirm HTTPS on the custom domain.
2. Update `siteUrl`, sitemap, robots, JSON-LD, canonical and social metadata together.
3. Add redirects from the Firebase subdomain to the canonical host if Firebase domain configuration permits.
4. Submit the sitemap.
5. Inspect every indexable route.
6. Request indexing only after URL Inspection shows the final canonical response.
7. Verify that removed private-class and unknown routes are not present in the sitemap or navigation.
