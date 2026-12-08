import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getFaqs } from '@/lib/payload'
import { faqRegion } from '@/lib/render'

export const metadata: Metadata = { title: 'Devenir référent' }

export default async function Page() {
  const faqs = await getFaqs('referent')
  return <MaquetteBody id="referent" script={['common', 'forms']} regions={{ faq: faqRegion(faqs) }} />
}
