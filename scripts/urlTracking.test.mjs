import test from 'node:test'
import assert from 'node:assert/strict'
import { cleanUrlString, removeUtmParameters } from '../src/utils/urlTracking.js'

test('removes utm_source from the homepage', () => {
  const result = cleanUrlString('https://choreographybyanshi.com/?utm_source=chatgpt.com')
  assert.equal(result.changed, true)
  assert.equal(result.url, '/')
})

test('preserves regional route trailing slash', () => {
  const result = cleanUrlString('https://choreographybyanshi.com/choreographer-bhopal/?utm_source=chatgpt.com')
  assert.equal(result.changed, true)
  assert.equal(result.url, '/choreographer-bhopal/')
})

test('preserves legitimate query parameters and fragments', () => {
  const result = cleanUrlString(
    'https://choreographybyanshi.com/choreographer-indore/?ref=portfolio&utm_medium=social&utm_campaign=launch#contact',
  )
  assert.equal(result.changed, true)
  assert.equal(result.url, '/choreographer-indore/?ref=portfolio#contact')
})

test('removes every utm-prefixed parameter', () => {
  const result = cleanUrlString(
    'https://choreographybyanshi.com/?utm_source=a&utm_medium=b&utm_campaign=c&utm_term=d&utm_content=e&booking=1#gallery',
  )
  assert.equal(result.changed, true)
  assert.equal(result.url, '/?booking=1#gallery')
})

test('leaves URLs without utm parameters unchanged', () => {
  const result = cleanUrlString('https://choreographybyanshi.com/dance-classes-bhopal/?booking=1#contact')
  assert.equal(result.changed, false)
  assert.equal(result.url, '/dance-classes-bhopal/?booking=1#contact')
})

test('uses replaceState without navigation', () => {
  const calls = []
  const locationObject = {
    href: 'https://choreographybyanshi.com/choreographer-bhopal/?utm_campaign=launch#contact',
  }
  const historyObject = {
    state: { existing: true },
    replaceState(state, title, url) {
      calls.push({ state, title, url })
    },
  }

  const changed = removeUtmParameters(locationObject, historyObject)

  assert.equal(changed, true)
  assert.deepEqual(calls, [{
    state: { existing: true },
    title: '',
    url: '/choreographer-bhopal/#contact',
  }])
})
