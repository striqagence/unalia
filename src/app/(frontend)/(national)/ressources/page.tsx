import type { Metadata } from 'next'
import { MaquetteBody } from '@/components/MaquetteBody'
import { getArticles } from '@/lib/payload'
import { ressourcesPageRegions } from '@/lib/render'

export const metadata: Metadata = { title: 'Ressources' }

export default async function Page() {
  const articles = await getArticles()
  return <MaquetteBody id="ressources" regions={ressourcesPageRegions(articles)} />
}
