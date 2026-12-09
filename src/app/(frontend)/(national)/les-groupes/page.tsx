import { MaquetteBody } from '@/components/MaquetteBody'
import { getFaqs, getGroups } from '@/lib/payload'
import { faqRegion, groupsPageRegions } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('lesGroupes')

export default async function Page() {
  const [groups, faqs] = await Promise.all([getGroups(), getFaqs('groupes')])
  return <MaquetteBody id="groupes" regions={{ ...groupsPageRegions(groups), faq: faqRegion(faqs) }} />
}
