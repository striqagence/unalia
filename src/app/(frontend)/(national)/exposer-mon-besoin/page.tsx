import { MaquetteBody } from '@/components/MaquetteBody'
import { getFaqs, getSettings } from '@/lib/payload'
import { contactLine, faqRegion } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('exposerMonBesoin')

export default async function Page() {
  const [settings, faqs] = await Promise.all([getSettings(), getFaqs('besoin')])
  return (
    <MaquetteBody
      id="contact"
      script={['common', 'forms']}
      regions={{ contact: contactLine(settings.contact), faq: faqRegion(faqs) }}
    />
  )
}
