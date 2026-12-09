import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getEventBySlug } from '@/lib/payload'
import { eventDetailHtml } from '@/lib/render'
import { buildMetadata } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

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
  return <MaquetteBody html={eventDetailHtml(event)} />
}
