import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getFaqs, getGroups } from '@/lib/payload'
import { faqRegion, groupsPageRegions } from '@/lib/render'

export const metadata: Metadata = { title: 'Les groupes' }

export default async function Page() {
  const [groups, faqs] = await Promise.all([getGroups(), getFaqs('groupes')])
  return <MaquetteBody id="groupes" regions={{ ...groupsPageRegions(groups), faq: faqRegion(faqs) }} />
}
