import { MaquetteBody } from '@/components/MaquetteBody'
import { getActiveExperts, getFaqs, getGroups, getSettings } from '@/lib/payload'
import { faqRegion, homeRegions, nationalTeamRegion } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('leReseau')

export default async function Page() {
  const [settings, faqs, experts, groups] = await Promise.all([
    getSettings(),
    getFaqs('reseau'),
    getActiveExperts(),
    getGroups(),
  ])
  return (
    <MaquetteBody
      id="reseau"
      regions={{
        team: nationalTeamRegion(settings.nationalTeam, experts),
        clist: homeRegions(groups).clist,
        faq: faqRegion(faqs),
      }}
    />
  )
}
