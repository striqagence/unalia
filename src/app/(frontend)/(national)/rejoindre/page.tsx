import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'

export const metadata: Metadata = { title: 'Rejoindre un groupe' }

export default function Page() {
  return <MaquetteBody id="rejoindre" script={['common', 'forms']} />
}
