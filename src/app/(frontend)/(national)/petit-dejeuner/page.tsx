import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getGroups } from '@/lib/payload'
import { breakfastGroupOptions } from '@/lib/render'
import { buildMetadata } from '@/lib/seo'

export const generateMetadata = (): Metadata =>
  buildMetadata({
    fallbackTitle: 'Venir à un petit-déjeuner',
    fallbackDescription:
      'Venez à un petit-déjeuner d’un groupe Unalia : tous les 15 jours, de 7 h 30 à 9 h 00, dirigeants du territoire et futurs membres bienvenus. Prenez contact avec le groupe de votre choix.',
  })

export default async function Page() {
  const groups = await getGroups()
  return (
    <MaquetteBody
      id="petit-dejeuner"
      script={['common', 'petitdej']}
      regions={{ bfgroups: breakfastGroupOptions(groups) }}
    />
  )
}
