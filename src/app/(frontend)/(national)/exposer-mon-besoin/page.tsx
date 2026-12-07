import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'

export const metadata: Metadata = { title: 'Exposer mon besoin' }

export default function Page() {
  return <MaquetteBody id="contact" />
}
