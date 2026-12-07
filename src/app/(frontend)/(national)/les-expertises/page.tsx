import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'

export const metadata: Metadata = { title: 'Les expertises' }

export default function Page() {
  return <MaquetteBody id="expertises" script="expertises" />
}
