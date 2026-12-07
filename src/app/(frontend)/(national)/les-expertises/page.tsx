import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Les expertises' }

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Les expertises"
        title={
          <>
            Tous les experts dont un dirigeant a besoin, <em>réunis dans un même groupe.</em>
          </>
        }
      >
        Du droit au développement commercial, chaque groupe réunit des métiers complémentaires, avec
        un seul professionnel par métier.
      </PageHero>
      <Todo>
        onglets par famille (collection families) et cartes métiers repliables (collection
        professions), Pourquoi des indépendants, FAQ (pages: expertises).
      </Todo>
    </>
  )
}
