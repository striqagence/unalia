import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Contact' }

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Parlons de <em>votre projet.</em>
          </>
        }
      >
        Une question, une demande de partenariat, un sujet presse ? L’équipe Unalia vous répond.
      </PageHero>
      <Todo>
        raccourcis par profil, formulaire → submissions (type contact), contact national (global
        settings), groupe historique.
      </Todo>
    </>
  )
}
