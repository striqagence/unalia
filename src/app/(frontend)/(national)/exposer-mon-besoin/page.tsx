import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getSettings } from '@/lib/payload'
import { contactLine } from '@/lib/render'

export const metadata: Metadata = { title: 'Exposer mon besoin' }

export default async function Page() {
  const settings = await getSettings()
  return (
    <MaquetteBody
      id="contact"
      script={['common', 'forms']}
      regions={{ contact: contactLine(settings.contact) }}
    />
  )
}
