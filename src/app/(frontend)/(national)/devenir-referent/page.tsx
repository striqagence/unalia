import { MaquetteBody } from '@/components/MaquetteBody'
import { getFaqs } from '@/lib/payload'
import { faqRegion } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('devenirReferent')

export default async function Page() {
  const faqs = await getFaqs('referent')
  return <MaquetteBody id="referent" script={['common', 'forms']} regions={{ faq: faqRegion(faqs) }} />
}
