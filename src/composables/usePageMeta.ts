import { SITE_NAME, SITE_ORIGIN, SITE_URL } from '../utils/site'

type PageMetaInput = {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article'
}

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string,
) {
  const selector = `meta[${attr}="${key}"]`
  let el = document.head.querySelector(selector) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function applyPageMeta({
  title,
  description,
  path = '/',
  image,
  type = 'website',
}: PageMetaInput) {
  const url =
    path === '/' ? SITE_URL : `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`

  document.title = title
  upsertMeta('name', 'description', description)
  upsertMeta('name', 'robots', 'index, follow')
  upsertLink('canonical', url)

  upsertMeta('property', 'og:title', title)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:type', type)
  upsertMeta('property', 'og:url', url)
  upsertMeta('property', 'og:site_name', SITE_NAME)
  upsertMeta('property', 'og:locale', 'es_PE')
  if (image) {
    upsertMeta('property', 'og:image', image)
  }

  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', title)
  upsertMeta('name', 'twitter:description', description)
  if (image) {
    upsertMeta('name', 'twitter:image', image)
  }
}
