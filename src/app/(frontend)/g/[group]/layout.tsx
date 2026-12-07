import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { getGroupBySlug, getPayloadClient } from '@/lib/payload'
import { nationalUrl } from '@/lib/site'

export const dynamic = 'force-dynamic'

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
  return (
    <>
      <div className="banner" style={{ background: 'var(--sable)' }}>
        <span>
          Vous êtes sur le site d’<b>{group.name}</b>
        </span>
        <a href={nationalUrl('/les-groupes')}>Changer de groupe · unalia.fr ↗</a>
      </div>
      <Header groupName={group.city} nationalHref={national} />
      <main>{children}</main>
      <Footer groups={groups.docs} nationalHref={national} />
    </>
  )
}
