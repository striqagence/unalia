import type { Metadata } from 'next'
import { PageHero, Todo } from '@/components/PageHero'

export const metadata: Metadata = { title: 'Mentions légales' }

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Informations légales" title={<>Mentions légales</>}>
        Informations relatives à l’éditeur et à l’hébergement du site.
      </PageHero>
      <Todo>éditeur, hébergement, données personnelles, cookies, crédits.</Todo>
    </>
  )
}
