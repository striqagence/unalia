import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getEvents, getGroups } from '@/lib/payload'
import { eventsPageRegions } from '@/lib/render'

export const metadata: Metadata = { title: 'Events' }

export default async function Page() {
  const [events, groups] = await Promise.all([getEvents(), getGroups()])
  return <MaquetteBody id="events" regions={eventsPageRegions(events, groups)} />
}
