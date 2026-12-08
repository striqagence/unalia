import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getSettings } from '@/lib/payload'
import { nationalTeamRegion } from '@/lib/render'

export const metadata: Metadata = { title: 'Le réseau' }

export default async function Page() {
  const settings = await getSettings()
  return <MaquetteBody id="reseau" regions={{ team: nationalTeamRegion(settings.nationalTeam) }} />
}
