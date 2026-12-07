import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Ressources' }

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Ressources"
        title={
          <>
            Un article par mois, <em>signé par un expert.</em>
          </>
        }
      >
        Des réponses concrètes aux questions que se posent les dirigeants.
      </PageHero>
      <Todo>
        article à la une, filtres par thème, liste (collection articles), inscription à la lettre.
      </Todo>
    </>
  )
}
