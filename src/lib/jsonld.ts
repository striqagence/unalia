/**
 * Générateurs de données structurées schema.org (JSON-LD).
 * Chaque fonction renvoie un objet JSON-LD prêt à passer à <JsonLd data={…} />.
 * Les URLs sont rendues absolues à partir de NEXT_PUBLIC_SERVER_URL.
 */
import type { Article, Event, Group, Media, Setting } from '@/payload-types'
import { groupUrl } from './site'

const SITE = (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')
const LOGO = `${SITE}/brand/unalia-logo.svg`

/** Résout un chemin en URL absolue. */
const abs = (path = ''): string => (/^https?:\/\//.test(path) ? path : `${SITE}${path.startsWith('/') ? '' : '/'}${path}`)

/** URL absolue d'un média (upload), ou undefined. */
function mediaUrl(m: (number | null) | Media | undefined): string | undefined {
  return m && typeof m === 'object' && m.url ? abs(m.url) : undefined
}

const asGroup = (g: number | Group | null | undefined): Group | null =>
  g && typeof g === 'object' ? g : null

/** Identité du réseau (à placer sur l'accueil national). */
export function organizationSchema(settings?: Setting | null): object {
  const sameAs = [settings?.contact?.linkedin].filter(Boolean) as string[]
  const email = settings?.contact?.email
  const phone = settings?.contact?.phone
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Unalia',
    url: SITE,
    logo: LOGO,
    description:
      'Unalia réunit des experts indépendants qui travaillent ensemble autour des dirigeants de TPE-PME : un seul point d’entrée, chaque décision vue sous tous ses angles.',
    ...(sameAs.length ? { sameAs } : {}),
    ...(email || phone
      ? {
          contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer support',
            ...(email ? { email } : {}),
            ...(phone ? { telephone: phone } : {}),
          },
        }
      : {}),
  }
}

/** Le site lui-même (à placer sur l'accueil national). */
export function websiteSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Unalia',
    url: SITE,
    inLanguage: 'fr-FR',
  }
}

/** Fil d'Ariane. `url` omis = élément courant (dernier maillon). */
export function breadcrumbSchema(items: { name: string; url?: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      ...(it.url ? { item: abs(it.url) } : {}),
    })),
  }
}

/** Un event (compte rendu ou à venir). */
export function eventSchema(e: Event): object {
  const g = asGroup(e.group)
  const image = mediaUrl(e.cover)
  const location = e.place
    ? {
        '@type': 'Place',
        name: e.place,
        ...(g?.city ? { address: { '@type': 'PostalAddress', addressLocality: g.city } } : {}),
      }
    : g?.city
      ? {
          '@type': 'Place',
          name: `Unalia ${g.city}`,
          address: { '@type': 'PostalAddress', addressLocality: g.city },
        }
      : undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.title,
    startDate: e.date,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    url: abs(`/events/${e.slug}`),
    ...(e.excerpt ? { description: e.excerpt } : {}),
    ...(image ? { image: [image] } : {}),
    ...(location ? { location } : {}),
    organizer: {
      '@type': 'Organization',
      name: g ? `Unalia ${g.city}` : 'Unalia',
      url: g && g.status === 'actif' ? groupUrl(g.slug) : SITE,
    },
  }
}

/** Un article (ressource). */
export function articleSchema(a: Article): object {
  const author = a.author && typeof a.author === 'object' ? a.author : null
  const image = mediaUrl(a.cover)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    mainEntityOfPage: abs(`/ressources/${a.slug}`),
    ...(a.excerpt ? { description: a.excerpt } : {}),
    ...(a.theme ? { articleSection: a.theme } : {}),
    ...(a.publishedAt ? { datePublished: a.publishedAt } : {}),
    ...(a.updatedAt || a.publishedAt ? { dateModified: a.updatedAt || a.publishedAt } : {}),
    ...(author ? { author: { '@type': 'Person', name: author.name } } : {}),
    ...(image ? { image: [image] } : {}),
    publisher: {
      '@type': 'Organization',
      name: 'Unalia',
      logo: { '@type': 'ImageObject', url: LOGO },
    },
  }
}

/** Un groupe local, rattaché au réseau national. */
export function groupSchema(g: Group): object {
  const address = g.place
    ? {
        '@type': 'PostalAddress',
        ...(g.place.address ? { streetAddress: g.place.address } : {}),
        addressLocality: g.city,
        addressCountry: 'FR',
      }
    : { '@type': 'PostalAddress', addressLocality: g.city, addressCountry: 'FR' }
  const image = mediaUrl(g.cover)
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: g.name,
    url: groupUrl(g.slug),
    ...(g.intro ? { description: g.intro } : {}),
    address,
    areaServed: g.city,
    parentOrganization: { '@type': 'Organization', name: 'Unalia', url: SITE },
    ...(image ? { image } : {}),
    ...(g.contact?.email ? { email: g.contact.email } : {}),
    ...(g.contact?.phone ? { telephone: g.contact.phone } : {}),
  }
}

/** Questions fréquentes (FAQPage), pour une page ou un article qui affiche une FAQ. */
export function faqSchema(faqs: { question?: string | null; answer?: string | null }[]): object | null {
  const items = (faqs ?? []).filter((f) => f.question && f.answer)
  if (!items.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}
