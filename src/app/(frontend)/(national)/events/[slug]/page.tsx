import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getEventBySlug, getEvents } from '@/lib/payload'
import { breadcrumbSchema, eventSchema } from '@/lib/jsonld'
import { eventDetailHtml } from '@/lib/render'
import { buildMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

/** Pré-génère une page statique par event (ISR : nouveaux events rendus à la demande). */
export async function generateStaticParams() {
  const events = await getEvents()
  return events.map((e) => ({ slug: e.slug }))
}

/** Jusqu'à 3 autres events, ceux du même groupe d'abord, pour le bloc « À découvrir ». */
function relatedEvents(all: Awaited<ReturnType<typeof getEvents>>, current: (typeof all)[number]) {
  const groupId = (g: (typeof all)[number]['group']) => (typeof g === 'object' && g ? g.id : g)
  const sameGroup = all.filter(
    (e) => e.slug !== current.slug && groupId(e.group) === groupId(current.group),
  )
  const others = all.filter(
    (e) => e.slug !== current.slug && groupId(e.group) !== groupId(current.group),
  )
  return [...sameGroup, ...others].slice(0, 3)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getEventBySlug((await params).slug)
  if (!event) return { title: 'Event' }
  return buildMetadata({
    metaTitle: event.metaTitle,
    metaDescription: event.metaDescription,
    ogImage: event.ogImage,
    fallbackTitle: event.title,
    fallbackDescription: event.excerpt,
    fallbackImage: event.cover,
  })
}

export default async function EventPage({ params }: Props) {
  const event = await getEventBySlug((await params).slug)
  if (!event) notFound()
  const all = await getEvents()
  const related = relatedEvents(all, event)
  return (
    <>
      <JsonLd
        data={[
          eventSchema(event),
          breadcrumbSchema([
            { name: 'Accueil', url: '/' },
            { name: 'Events', url: '/events' },
            { name: event.title },
          ]),
        ]}
      />
      <MaquetteBody html={eventDetailHtml(event, related)} />
    </>
  )
}
