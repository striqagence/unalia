import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Devenir référent' }

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Devenir référent"
        title={
          <>
            Ne rejoignez pas un réseau. <em>Créez celui de votre territoire.</em>
          </>
        }
      >
        Votre mission : créer et faire vivre un groupe de 15 à 20 experts indépendants et
        complémentaires.
      </PageHero>
      <Todo>
        mission, accompagnement, profil et territoire, lancement S-8 → M4+, organisation, FAQ
        (pages: referent), formulaire → submissions (type territoire).
      </Todo>
    </>
  )
}
