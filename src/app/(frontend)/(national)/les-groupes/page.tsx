import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Les groupes' }

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Les groupes Unalia"
        title={
          <>
            Trouvez le groupe Unalia <em>de votre territoire.</em>
          </>
        }
      >
        Chaque groupe réunit 15 à 20 experts indépendants d’un même bassin économique.
      </PageHero>
      <Todo>
        recherche par ville, cartes des groupes (collection groups), carte de France, FAQ (pages:
        groupes).
      </Todo>
    </>
  )
}
