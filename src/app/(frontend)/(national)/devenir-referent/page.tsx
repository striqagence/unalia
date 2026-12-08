import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'

export const metadata: Metadata = { title: 'Devenir référent' }

export default function Page() {
  return <MaquetteBody id="referent" script={['common', 'forms']} />
}
