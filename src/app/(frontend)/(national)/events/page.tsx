import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'

export const metadata: Metadata = { title: 'Events' }

export default function Page() {
  return <MaquetteBody id="events" />
}
