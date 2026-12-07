import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Exposer mon besoin' }

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Exposer mon besoin"
        title={
          <>
            Dites-nous ce qui vous occupe, <em>on vous oriente.</em>
          </>
        }
      >
        Le groupe le plus proche de chez vous vous recontacte et vous présente les bons experts.
      </PageHero>
      <Todo>
        formulaire en 3 étapes → collection submissions (type besoin), engagements, FAQ (pages:
        besoin).
      </Todo>
    </>
  )
}
