import { useEffect } from 'react'
import { applySeoMetadata } from '../utils/seoMetadata'

export default function Seo(props) {
  const { title, description, canonical, ogImage, noindex } = props
  useEffect(() => {
    applySeoMetadata({ title, description, canonical, ogImage, noindex })
  }, [title, description, canonical, ogImage, noindex])

  return null
}
