import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Le réseau' }

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Le réseau Unalia"
        title={
          <>
            Un réseau national d’experts indépendants, <em>organisé en groupes locaux.</em>
          </>
        }
      >
        Unalia réunit, ville par ville, des entrepreneurs du conseil et du patrimoine qui se
        connaissent, se font confiance et travaillent ensemble pour les dirigeants de leur
        territoire.
      </PageHero>
      <Todo>
        Qu’est-ce qu’Unalia, Notre histoire, La vie d’un groupe, Valeurs, Organisation, Expertises,
        Carte, Rejoindre, FAQ (pages: reseau).
      </Todo>
    </>
  )
}
