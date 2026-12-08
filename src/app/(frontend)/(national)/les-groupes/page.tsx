import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getGroups } from '@/lib/payload'
import { groupsPageRegions } from '@/lib/render'

export const metadata: Metadata = { title: 'Les groupes' }

export default async function Page() {
  const groups = await getGroups()
  return <MaquetteBody id="groupes" regions={groupsPageRegions(groups)} />
}
