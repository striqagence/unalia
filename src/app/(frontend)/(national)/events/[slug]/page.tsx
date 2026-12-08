import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getEventBySlug } from '@/lib/payload'
import { eventDetailHtml } from '@/lib/render'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const event = await getEventBySlug((await params).slug)
  return { title: event?.title ?? 'Event' }
}

export default async function EventPage({ params }: Props) {
  const event = await getEventBySlug((await params).slug)
  if (!event) notFound()
  return <MaquetteBody html={eventDetailHtml(event)} />
}
