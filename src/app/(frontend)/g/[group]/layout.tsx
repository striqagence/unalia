import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getGroupBySlug, getPayloadClient } from '@/lib/payload'
import { groupUrl, nationalUrl } from '@/lib/site'

// ISR : voir (national)/layout.tsx. Les sites de groupe sont rendus à la
// première visite puis mis en cache et régénérés toutes les 5 minutes.
export const revalidate = 300

export default async function GroupLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ group: string }>
}) {
  const { group: slug } = await params
  const group = await getGroupBySlug(slug)
  if (!group) notFound()
  const payload = await getPayloadClient()
  const groups = await payload.find({ collection: 'groups', limit: 50, sort: 'name', depth: 0 })
  const national = nationalUrl('').replace(/\/$/, '')
  const groupsSubmenu = groups.docs
    .filter((g) => g.status === 'actif')
    .map((g) => ({ label: g.city, href: groupUrl(g.slug) }))
  return (
    <>
      <div className="sitebar2">
        Vous êtes sur le site d’<b>{group.name}</b>
        <a href={nationalUrl('/les-groupes')}>Changer de groupe · unalia.fr ↗</a>
      </div>
      <Header groupBadge={group.city} nationalHref={national} groupsSubmenu={groupsSubmenu} />
      <main>{children}</main>
      <Footer groups={groups.docs} nationalHref={national} />
    </>
  )
}
