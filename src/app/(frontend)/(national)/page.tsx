import { MaquetteBody } from '@/components/MaquetteBody'
import { getGroups } from '@/lib/payload'
import { homeRegions } from '@/lib/render'

export default async function HomePage() {
  const groups = await getGroups()
  return <MaquetteBody id="home" regions={homeRegions(groups)} />
}
