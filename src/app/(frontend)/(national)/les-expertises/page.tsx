import { MaquetteBody } from '@/components/MaquetteBody'
import { getExpertiseTaxonomy, getFaqs } from '@/lib/payload'
import { expertisesRegions, faqRegion } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('lesExpertises')

export default async function Page() {
  const [{ families, professions }, faqs] = await Promise.all([
    getExpertiseTaxonomy(),
    getFaqs('expertises'),
  ])
  return (
    <MaquetteBody
      id="expertises"
      script="expertises"
      regions={{ ...expertisesRegions(families, professions), faq: faqRegion(faqs) }}
    />
  )
}
