export const UTM_PARAM_PATTERN = /^utm_/i

export function cleanUrlString(value) {
  const url = new URL(value)
  let changed = false

  for (const key of [...url.searchParams.keys()]) {
    if (UTM_PARAM_PATTERN.test(key)) {
      url.searchParams.delete(key)
      changed = true
    }
  }

  return {
    changed,
    url: `${url.pathname}${url.search}${url.hash}`,
  }
}

export function removeUtmParameters(locationObject = window.location, historyObject = window.history) {
  const result = cleanUrlString(locationObject.href)

  if (result.changed) {
    historyObject.replaceState(historyObject.state, '', result.url)
  }

  return result.changed
}
