import { MaquetteBody } from '@/components/MaquetteBody'
import { getActiveExperts, getFaqs, getSettings } from '@/lib/payload'
import { faqRegion, nationalTeamRegion } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('leReseau')

export default async function Page() {
  const [settings, faqs, experts] = await Promise.all([
    getSettings(),
    getFaqs('reseau'),
    getActiveExperts(),
  ])
  return (
    <MaquetteBody
      id="reseau"
      regions={{ team: nationalTeamRegion(settings.nationalTeam, experts), faq: faqRegion(faqs) }}
    />
  )
}
