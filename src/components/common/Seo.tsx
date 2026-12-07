import { useEffect } from 'react'

export function Seo({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | Coral Interiors`
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.append(meta) }
    meta.setAttribute('content', description)
    for (const [property, content] of [['og:title', document.title], ['og:description', description]]) {
      let openGraph = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
      if (!openGraph) { openGraph = document.createElement('meta'); openGraph.setAttribute('property', property); document.head.append(openGraph) }
      openGraph.content = content
    }
    if (!document.querySelector('#coral-local-business')) {
      const schema = document.createElement('script')
      schema.id = 'coral-local-business'
      schema.type = 'application/ld+json'
      schema.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': ['InteriorDesigner', 'ProfessionalService'], name: 'Coral Interiors', description: 'A Bengaluru interior design studio creating thoughtful residential and commercial spaces.', url: window.location.origin, address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' }, areaServed: ['Bengaluru', 'Mysuru', 'Hyderabad', 'Chennai', 'Mumbai', 'Pune', 'Goa'] })
      document.head.append(schema)
    }
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.append(canonical) }
    canonical.href = window.location.origin + window.location.pathname
    return () => { canonical?.remove() }
  }, [title, description])
  return null
}

