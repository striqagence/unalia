import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getSettings } from '@/lib/payload'
import { legalRegions } from '@/lib/render'

export const metadata: Metadata = { title: 'Mentions légales' }

export default async function Page() {
  const settings = await getSettings()
  return <MaquetteBody id="legal" regions={legalRegions(settings.legal)} />
}
