import { JsonLd } from '@/components/JsonLd'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getActiveExperts, getGroups, getSettings } from '@/lib/payload'
import { organizationSchema, websiteSchema } from '@/lib/jsonld'
import { homeRegions } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('home')

export default async function HomePage() {
  const [groups, settings, experts] = await Promise.all([
    getGroups(),
    getSettings(),
    getActiveExperts(),
  ])
  return (
    <>
      <JsonLd data={[organizationSchema(settings), websiteSchema()]} />
      <MaquetteBody id="home" regions={homeRegions(groups, experts)} />
    </>
  )
}
