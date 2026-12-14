export function setMeta(attributeName, attributeValue, content) {
  if (!content) return
  const selector = `meta[${attributeName}="${attributeValue}"]`
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attributeName, attributeValue)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

export function setLinkMeta(rel, href) {
  if (!href) return
  let element = document.head.querySelector(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', rel)
    document.head.appendChild(element)
  }
  element.setAttribute('href', href)
}

export function applySeoMetadata({
  title,
  description,
  canonical,
  ogTitle = title,
  ogDescription = description,
  ogImage,
  noindex = false,
}) {
  if (title) document.title = title
  setMeta('name', 'description', description)
  setMeta('name', 'robots', noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
  setMeta('property', 'og:title', ogTitle)
  setMeta('property', 'og:description', ogDescription)
  setMeta('property', 'og:type', 'website')
  setMeta('property', 'og:url', canonical)
  setMeta('name', 'twitter:card', 'summary_large_image')
  setMeta('name', 'twitter:title', ogTitle)
  setMeta('name', 'twitter:description', ogDescription)
  if (ogImage) {
    setMeta('property', 'og:image', ogImage)
    setMeta('name', 'twitter:image', ogImage)
  }
  setLinkMeta('canonical', canonical)
}
