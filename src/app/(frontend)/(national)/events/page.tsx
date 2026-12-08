import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getEvents, getFaqs, getGroups } from '@/lib/payload'
import { eventsPageRegions, faqRegion } from '@/lib/render'

export const metadata: Metadata = { title: 'Events' }

export default async function Page() {
  const [events, groups, faqs] = await Promise.all([getEvents(), getGroups(), getFaqs('events')])
  return (
    <MaquetteBody id="events" regions={{ ...eventsPageRegions(events, groups), faq: faqRegion(faqs) }} />
  )
}
