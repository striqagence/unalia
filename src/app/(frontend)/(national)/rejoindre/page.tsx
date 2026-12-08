import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getFaqs } from '@/lib/payload'
import { faqRegion } from '@/lib/render'

export const metadata: Metadata = { title: 'Rejoindre un groupe' }

export default async function Page() {
  const faqs = await getFaqs('rejoindre')
  return <MaquetteBody id="rejoindre" script={['common', 'forms']} regions={{ faq: faqRegion(faqs) }} />
}
