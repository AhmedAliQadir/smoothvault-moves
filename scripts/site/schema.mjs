// JSON-LD builders. Every value must match what's visible on the page and in data/business.mjs.
// No AggregateRating or Review markup: the site doesn't host first-party reviews (see docs/GOOGLE_REVIEWS_INTEGRATION.md).
import { ORIGIN, business } from './data/business.mjs'

export const BUSINESS_ID = `${ORIGIN}/#business`
export const WEBSITE_ID = `${ORIGIN}/#website`

export function businessNode(services = []) {
  const node = {
    '@type': 'MovingCompany',
    '@id': BUSINESS_ID,
    name: business.name,
    legalName: business.legalName,
    url: `${ORIGIN}/`,
    logo: { '@type': 'ImageObject', url: business.logo, width: 512, height: 512 },
    image: business.image,
    slogan: business.slogan,
    description: business.description,
    telephone: business.phoneE164,
    email: business.email,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: business.phoneE164,
      email: business.email,
      areaServed: 'GB',
      availableLanguage: 'en-GB',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: business.hours.days,
        opens: business.hours.opens,
        closes: business.hours.closes,
      },
    ],
    // Service-area business: no street address or coordinates until the client confirms one
    // they're happy to publish (docs/CLIENT_ACTION_REQUIRED.md).
    areaServed: [
      ...business.nations.map((n) => ({ '@type': 'Country', name: n })),
      ...business.cities.map((c) => ({ '@type': 'City', name: c })),
    ],
  }
  if (business.sameAs.length) node.sameAs = business.sameAs
  if (services.length) {
    node.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: 'Removals and storage services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: `${ORIGIN}/services/${s.slug}/` },
      })),
    }
  }
  return node
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${ORIGIN}/`,
    name: business.name,
    inLanguage: 'en-GB',
    publisher: { '@id': BUSINESS_ID },
  }
}

export function webPageNode({ url, name, description, breadcrumb, about }) {
  const n = {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en-GB',
    isPartOf: { '@id': WEBSITE_ID },
  }
  if (breadcrumb) n.breadcrumb = { '@id': `${url}#breadcrumb` }
  if (about) n.about = { '@id': about }
  return n
}

export function breadcrumbNode(url, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  }
}

// FAQPage markup only mirrors FAQs that are visible on the same page. Google currently limits FAQ rich
// results to authoritative government and health sites, so this is for understanding, not for a rich result.
export function faqNode(url, faqs) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function serviceNode(url, s) {
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: s.name,
    serviceType: s.name,
    description: s.description,
    url,
    image: `${ORIGIN}/img/${s.image}.jpg`,
    provider: { '@id': BUSINESS_ID },
    areaServed: business.nations.map((n) => ({ '@type': 'Country', name: n })),
  }
}

export const graph = (nodes) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c')}</script>`
