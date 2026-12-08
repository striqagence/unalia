import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getFaqs, getSettings } from '@/lib/payload'
import { faqRegion, nationalTeamRegion } from '@/lib/render'

export const metadata: Metadata = { title: 'Le réseau' }

export default async function Page() {
  const [settings, faqs] = await Promise.all([getSettings(), getFaqs('reseau')])
  return (
    <MaquetteBody
      id="reseau"
      regions={{ team: nationalTeamRegion(settings.nationalTeam), faq: faqRegion(faqs) }}
    />
  )
}
