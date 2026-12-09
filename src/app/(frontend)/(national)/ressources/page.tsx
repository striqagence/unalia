import { MaquetteBody } from '@/components/MaquetteBody'
import { getArticles } from '@/lib/payload'
import { ressourcesPageRegions } from '@/lib/render'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = () => pageMetadata('ressources')

export default async function Page() {
  const articles = await getArticles()
  return <MaquetteBody id="ressources" regions={ressourcesPageRegions(articles)} />
}
