import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Events' }

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Les events"
        title={
          <>
            Des rencontres utiles, <em>dans chaque groupe.</em>
          </>
        }
      >
        Conférences, tables rondes, soirées thématiques : 3 à 4 fois par an, chaque groupe ouvre ses
        portes aux dirigeants de son territoire.
      </PageHero>
      <Todo>prochain event, events passés (collection events), FAQ (pages: events).</Todo>
    </>
  )
}
