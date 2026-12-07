import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero, Todo } from '@/components/PageHero'
import { getGroupBySlug } from '@/lib/payload'

type Props = { params: Promise<{ group: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const group = await getGroupBySlug((await params).group)
  return { title: group?.name ?? 'Groupe' }
}

export default async function GroupHome({ params }: Props) {
  const group = await getGroupBySlug((await params).group)
  if (!group) notFound()
  return (
    <>
      <PageHero
        eyebrow={`${group.historic ? 'Groupe historique · ' : ''}${group.city}`}
        title={<>{group.name}</>}
      >
        {group.intro}
      </PageHero>
      <Todo>
        page groupe (modèle Erstein) — experts du groupe, events du groupe, vie du groupe, lieu,
        rejoindre, FAQ (pages: groupe).
      </Todo>
    </>
  )
}
