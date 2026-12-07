import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'

export const metadata: Metadata = { title: 'Les groupes' }

export default function Page() {
  return <MaquetteBody id="groupes" />
}
