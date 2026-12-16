import type { Metadata } from 'next'
import Script from 'next/script'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getGroupBySlug } from '@/lib/payload'
import { breakfastDatesRegion } from '@/lib/render'
import { buildMetadata } from '@/lib/seo'

export const generateMetadata = (): Metadata =>
  buildMetadata({
    fallbackTitle: 'Venir à un petit-déjeuner',
    fallbackDescription:
      'Venez à un petit-déjeuner du groupe Unalia Erstein : tous les 15 jours, de 7 h 30 à 9 h 00, dirigeants du territoire et futurs membres bienvenus, sur inscription.',
  })

export default async function Page() {
  const group = await getGroupBySlug('erstein')
  const data = `window.__PDJ={group:${group?.id ?? 'null'},subject:${JSON.stringify(
    'Petit-déjeuner · Unalia Erstein',
  )}}`
  return (
    <>
      <Script id="pdj-data" strategy="afterInteractive">
        {data}
      </Script>
      <MaquetteBody
        id="petit-dejeuner"
        script={['common', 'petitdej']}
        regions={{ bfdates: breakfastDatesRegion() }}
      />
    </>
  )
}
