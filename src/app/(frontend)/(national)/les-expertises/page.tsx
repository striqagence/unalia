import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getExpertiseTaxonomy } from '@/lib/payload'
import { expertisesRegions } from '@/lib/render'

export const metadata: Metadata = { title: 'Les expertises' }

export default async function Page() {
  const { families, professions } = await getExpertiseTaxonomy()
  return (
    <MaquetteBody
      id="expertises"
      script="expertises"
      regions={expertisesRegions(families, professions)}
    />
  )
}
