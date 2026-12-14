import test from 'node:test'
import assert from 'node:assert/strict'
import { landingPages } from '../src/data/landingPages.js'
import { homepageFaqs } from '../src/data/faqs.js'

test('homepage has 3-5 FAQs', () => {
  assert.ok(homepageFaqs.length >= 3)
  assert.ok(homepageFaqs.length <= 5)
})

test('every landing page has 3-5 FAQs', () => {
  for (const [route, page] of Object.entries(landingPages)) {
    assert.ok(page.faq?.length >= 3, `${route} has fewer than 3 FAQs`)
    assert.ok(page.faq.length <= 5, `${route} has more than 5 FAQs`)
  }
})

test('city FAQ questions are not duplicated across city pages', () => {
  const cityRoutes = [
    '/choreographer-bhopal',
    '/choreographer-indore',
    '/choreographer-gwalior',
    '/choreographer-vidisha',
    '/choreographer-jhansi',
    '/choreographer-niwari',
  ]
  const seen = new Map()

  for (const route of cityRoutes) {
    for (const [question] of landingPages[route].faq) {
      assert.equal(seen.has(question), false, `Duplicate city FAQ question: ${question}`)
      seen.set(question, route)
    }
  }
})

test('FAQ answers contain no unsupported rank or award claims', () => {
  const text = [
    ...homepageFaqs.map((item) => `${item.question} ${item.answer}`),
    ...Object.values(landingPages).flatMap((page) =>
      (page.faq || []).flatMap(([question, answer]) => [`${question} ${answer}`]),
    ),
  ].join(' ').toLowerCase()

  assert.doesNotMatch(text, /number one|#1|best choreographer|award|ranking|years of experience/)
})
