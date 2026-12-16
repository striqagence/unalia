import { JsonLd } from '@/components/JsonLd'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getGroups, getSettings } from '@/lib/payload'
import { organizationSchema, websiteSchema } from '@/lib/jsonld'
import { homeRegions } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('home')

export default async function HomePage() {
  const [groups, settings] = await Promise.all([getGroups(), getSettings()])
  return (
    <>
      <JsonLd data={[organizationSchema(settings), websiteSchema()]} />
      <MaquetteBody id="home" regions={homeRegions(groups)} />
    </>
  )
}
