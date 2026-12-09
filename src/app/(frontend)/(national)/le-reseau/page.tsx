import { MaquetteBody } from '@/components/MaquetteBody'
import { getFaqs, getSettings } from '@/lib/payload'
import { faqRegion, nationalTeamRegion } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('leReseau')

export default async function Page() {
  const [settings, faqs] = await Promise.all([getSettings(), getFaqs('reseau')])
  return (
    <MaquetteBody
      id="reseau"
      regions={{ team: nationalTeamRegion(settings.nationalTeam), faq: faqRegion(faqs) }}
    />
  )
}
