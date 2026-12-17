import type { ReactNode } from 'react'
import { Banner } from '@/components/Banner'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getPayloadClient } from '@/lib/payload'

// Rendu statique régénéré périodiquement (ISR) : les pages sont servies depuis
// le CDN (TTFB quasi nul) et rafraîchies côté serveur toutes les 5 minutes, au
// lieu d'être recalculées + requêtées en base à chaque visite.
export const revalidate = 300

export default async function NationalLayout({ children }: { children: ReactNode }) {
  const payload = await getPayloadClient()
  const [settings, groups] = await Promise.all([
    payload.findGlobal({ slug: 'settings' }),
    payload.find({ collection: 'groups', limit: 50, sort: 'name', depth: 0 }),
  ])
  return (
    <>
      {settings.banner?.enabled && <Banner {...settings.banner} />}
      <Header />
      <main>{children}</main>
      <Footer groups={groups.docs} linkedin={settings.contact?.linkedin} />
    </>
  )
}
