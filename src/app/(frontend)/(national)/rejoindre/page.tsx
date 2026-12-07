import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Rejoindre un groupe' }

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Experts indépendants"
        title={
          <>
            Rejoignez le groupe Unalia <em>de votre territoire.</em>
          </>
        }
      >
        Un collectif d’experts complémentaires qui se connaissent, se recommandent et travaillent
        ensemble.
      </PageHero>
      <Todo>
        ce que vous y gagnez, critères, valeurs, 6 étapes, FAQ (pages: rejoindre), formulaire →
        submissions (type candidature).
      </Todo>
    </>
  )
}
