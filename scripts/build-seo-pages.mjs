import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { landingPages } from '../src/data/landingPages.js'
import { homepageFaqs } from '../src/data/faqs.js'

const distDir = path.resolve('dist')
const siteUrl = 'https://anshi-portfolio.web.app/'
const indexPath = path.join(distDir, 'index.html')
const baseHtml = await readFile(indexPath, 'utf8')

const pages = [
  {
    route: 'choreographer-bhopal',
    title: 'Choreographer in Bhopal | Anshi Gupta',
    description: 'Wedding, Sangeet, Haldi, Mehendi, entry, school and college choreography in Bhopal with Anshi Gupta.',
  },
  {
    route: 'choreographer-indore',
    title: 'Choreographer in Indore | Anshi Gupta',
    description: 'Wedding and event choreography bookings in Indore for Sangeet, Haldi, Mehendi and performance events.',
  },
  {
    route: 'choreographer-gwalior',
    title: 'Choreographer in Gwalior | Anshi Gupta',
    description: 'Sangeet, wedding, Haldi, Mehendi and school event choreography bookings in Gwalior.',
  },
  {
    route: 'choreographer-vidisha',
    title: 'Choreographer in Vidisha | Anshi Gupta',
    description: 'Wedding, Sangeet, school and college event choreography bookings in Vidisha.',
  },
  {
    route: 'choreographer-jhansi',
    title: 'Choreographer in Jhansi | Anshi Gupta',
    description: 'Wedding, Sangeet, Haldi, Mehendi and entry choreography bookings in Jhansi, Uttar Pradesh.',
  },
  {
    route: 'choreographer-niwari',
    title: 'Choreographer in Niwari | Anshi Gupta',
    description: 'Wedding, Sangeet, Haldi, Mehendi and institutional choreography bookings in Niwari, Madhya Pradesh.',
  },
  {
    route: 'bride-groom-entry-choreography',
    title: 'Bride & Groom Entry Choreography | Anshi Gupta',
    description: 'Plan bride and groom entry choreography with music, movement and venue-aware performance preparation.',
  },
  {
    route: 'dance-classes-bhopal',
    title: 'Dance Classes in Bhopal | Anshi Gupta',
    description: 'Regular dance classes and private one-to-one dance lessons in Bhopal with Anshi Gupta.',
  },
  {
    route: 'wedding-choreographer-bhopal',
    title: 'Wedding Choreographer in Bhopal | Anshi Gupta',
    description: 'Explore wedding and Sangeet choreography in Bhopal with Anshi Gupta for couple, family and celebration dance performances.',
  },
  {
    route: 'sangeet-choreographer-bhopal',
    title: 'Sangeet Choreographer in Bhopal | Anshi Gupta',
    description: 'Book Sangeet and family dance choreography in Bhopal with personalised routines for wedding celebrations.',
  },
  {
    route: 'haldi-mehendi-choreography',
    title: 'Haldi & Mehendi Choreography in Bhopal | Anshi Gupta',
    description: 'Explore Haldi and Mehendi dance choreography in Bhopal for relaxed family and celebration performances.',
  },
  {
    route: 'school-event-choreographer',
    title: 'School Event Choreographer in Bhopal | Anshi Gupta',
    description: 'Choreography for school annual functions, cultural programmes and student group performances in Bhopal.',
  },
]

function replaceTag(html, tagPattern, replacement) {
  if (!tagPattern.test(html)) return html
  return html.replace(tagPattern, replacement)
}

for (const page of pages) {
  const canonical = `${siteUrl}${page.route}/`
  const ogImage = `${siteUrl}images/hero/hero-main-desktop.jpg`

  let html = replaceTag(baseHtml, /<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
  html = replaceTag(html, /<meta name="description" content="[^"]*"[^>]*>/, `<meta name="description" content="${page.description}" />`)
  html = replaceTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonical}" />`)
  html = replaceTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${page.title}" />`)
  html = replaceTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${page.description}" />`)
  html = replaceTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
  html = replaceTag(html, /<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${ogImage}" />`)
  html = replaceTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${page.title}" />`)
  html = replaceTag(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${page.description}" />`)
  html = replaceTag(html, /<meta name="twitter:image" content="[^"]*" \/>/, `<meta name="twitter:image" content="${ogImage}" />`)

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: page.title, item: canonical },
    ],
  }
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.title,
    description: page.description,
    url: canonical,
    provider: {
      '@type': 'Person',
      name: 'Anshi Gupta',
      url: siteUrl,
    },
  }
  const routeData = landingPages[`/${page.route}`]
  const faqSchema = routeData?.faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: routeData.faq.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: answer,
          },
        })),
      }
    : null
  html = html.replace(
    '</head>',
    `<script type="application/ld+json">${JSON.stringify(breadcrumbs).replace(/</g, '\\u003c')}</script>\n    <script type="application/ld+json">${JSON.stringify(serviceSchema).replace(/</g, '\\u003c')}</script>\n    ${faqSchema ? `<script type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g, '\\u003c')}</script>\n    ` : ''}</head>`,
  )

  const outputDir = path.join(distDir, page.route)
  await mkdir(outputDir, { recursive: true })
  await writeFile(path.join(outputDir, 'index.html'), html)
}

const homepageFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homepageFaqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer,
    },
  })),
}

const homepageHtml = baseHtml.replace(
  '</head>',
  `<script type="application/ld+json">${JSON.stringify(homepageFaqSchema).replace(/</g, '\\u003c')}</script>\n  </head>`,
)
await writeFile(indexPath, homepageHtml)
