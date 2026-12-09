import { MaquetteBody } from '@/components/MaquetteBody'
import { getFaqs } from '@/lib/payload'
import { faqRegion } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('rejoindre')

export default async function Page() {
  const faqs = await getFaqs('rejoindre')
  return <MaquetteBody id="rejoindre" script={['common', 'forms']} regions={{ faq: faqRegion(faqs) }} />
}
