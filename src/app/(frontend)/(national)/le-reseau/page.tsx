import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'

export const metadata: Metadata = { title: 'Le réseau' }

export default function Page() {
  return <MaquetteBody id="reseau" />
}
