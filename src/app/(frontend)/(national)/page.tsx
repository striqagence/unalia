import { PageHero, Todo } from '@/components/PageHero'

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow="Réseau d’experts indépendants · pour les dirigeants"
        title={
          <>
            Nos experts vous accompagnent. <em>Vos décisions y gagnent.</em>
          </>
        }
      >
        Avocat, expert-comptable, notaire, courtier, RH… Les membres d’Unalia travaillent ensemble
        autour de votre entreprise. Un seul point d’entrée, et chaque décision vue sous tous ses
        angles.
      </PageHero>
      <Todo>
        home validée — hero, 3 points, Pourquoi un groupe, Un sujet plusieurs regards, Comment ça
        marche, Events, Carte des groupes, Témoignage, Formulaire, Cartes expert/référent.
      </Todo>
    </>
  )
}
