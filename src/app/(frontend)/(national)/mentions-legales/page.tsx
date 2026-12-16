import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'

export const metadata: Metadata = { title: 'Mentions légales' }

export default function Page() {
  return <MaquetteBody id="legal" />
}
