/**
 * Ajoute trois articles à la rubrique Ressources, signés par de vrais experts
 * actifs du groupe Erstein.
 *
 *   pnpm ressources:articles
 *
 * Idempotent : chaque article est repéré par son slug ; s'il existe déjà, son
 * contenu est mis à jour (pas de doublon). L'auteur est résolu vers l'expert
 * actif portant le slug indiqué ; s'il est introuvable, l'article est créé
 * sans auteur (plutôt que d'échouer).
 *
 * Ne touche QUE la collection « articles » : aucun réglage global, aucun
 * expert, aucun autre contenu n'est modifié.
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { rt } from './data'

type NewArticle = {
  slug: string
  title: string
  theme: 'Transmettre' | 'Financer' | 'Recruter' | 'Protéger' | 'Développer'
  readingTime: number
  authorSlug: string
  excerpt: string
  publishedAt: string
  content: ReturnType<typeof rt>
}

const ARTICLES: NewArticle[] = [
  {
    slug: 'tresorerie-trois-leviers-avant-le-credit',
    title: 'Trésorerie : trois leviers à activer avant de demander un crédit',
    theme: 'Financer',
    readingTime: 5,
    authorSlug: 'erstein-thiffany-lanaud', // Expert-comptable
    excerpt:
      'Avant d’emprunter, une entreprise peut souvent libérer de la trésorerie en interne. Trois leviers concrets, à regarder en premier.',
    publishedAt: '2026-02-03T08:00:00.000Z',
    content: rt([
      {
        t: 'p',
        text: 'Quand la trésorerie se tend, le réflexe est d’aller voir son banquier. C’est parfois justifié, mais pas toujours le premier geste : une partie du cash est souvent immobilisée dans le fonctionnement courant de l’entreprise. Voici où regarder avant de s’endetter.',
      },
      { t: 'h3', text: 'Raccourcir le poste clients' },
      {
        t: 'p',
        text: 'Des factures émises en retard, des délais de paiement trop longs, des relances inexistantes : le poste clients est le premier gisement de trésorerie. Facturer dès la prestation terminée, demander un acompte et relancer avec méthode change souvent la donne en quelques semaines.',
      },
      { t: 'h3', text: 'Lisser les décaissements' },
      {
        t: 'p',
        text: 'Mensualiser l’impôt et les charges, négocier les échéances fournisseurs, étaler les gros achats : on évite les à-coups qui obligent à piocher dans un découvert coûteux. L’objectif n’est pas de payer moins, mais de payer au bon rythme.',
      },
      { t: 'h3', text: 'Ne pas attendre d’être à court' },
      {
        t: 'p',
        text: 'Un plan de trésorerie à douze mois, même simple, montre les tensions avant qu’elles arrivent. C’est aussi ce qui permet, le jour où un financement est vraiment nécessaire, de le négocier en position de force plutôt que dans l’urgence.',
      },
    ]),
  },
  {
    slug: 'reussir-integration-nouveau-collaborateur',
    title: 'Réussir l’intégration d’un nouveau collaborateur',
    theme: 'Recruter',
    readingTime: 4,
    authorSlug: 'erstein-matthieu-schuck', // Conseil RH
    excerpt:
      'Un recrutement réussi ne s’arrête pas à la signature. Les premières semaines décident souvent de la suite.',
    publishedAt: '2026-01-20T08:00:00.000Z',
    content: rt([
      {
        t: 'p',
        text: 'On investit beaucoup pour trouver la bonne personne, puis on la laisse se débrouiller le premier jour. C’est dommage : une intégration soignée réduit fortement le risque de départ précoce et fait gagner des mois de productivité.',
      },
      { t: 'h3', text: 'Préparer avant le premier jour' },
      {
        t: 'p',
        text: 'Poste de travail prêt, accès créés, planning des premières rencontres, référent identifié : tout ce qui est réglé en amont évite au nouveau venu de passer sa première semaine à attendre. Un message d’accueil avant l’arrivée pose déjà un cadre rassurant.',
      },
      { t: 'h3', text: 'Cadrer les 90 premiers jours' },
      {
        t: 'p',
        text: 'Des objectifs clairs à 30, 60 et 90 jours, des points réguliers, un retour honnête dans les deux sens : le collaborateur sait où il va, et le dirigeant repère vite ce qui coince. C’est à ce moment-là, pas à l’entretien, que se joue la réussite du recrutement.',
      },
    ]),
  },
  {
    slug: 'visibilite-trois-fondations-avant-la-publicite',
    title: 'Gagner en visibilité : trois fondations avant la publicité',
    theme: 'Développer',
    readingTime: 4,
    authorSlug: 'erstein-audrey-braun', // Marketing, Communication & IA
    excerpt:
      'Investir en publicité sans base solide, c’est remplir un seau percé. Trois fondations à poser d’abord.',
    publishedAt: '2026-01-13T08:00:00.000Z',
    content: rt([
      {
        t: 'p',
        text: 'Beaucoup de dirigeants veulent « faire de la pub » pour se développer. Avant d’acheter de la visibilité, mieux vaut s’assurer que ce qu’on montre convertit : sinon, chaque euro dépensé amène des visiteurs qui repartent.',
      },
      { t: 'h3', text: 'Clarifier son offre' },
      {
        t: 'p',
        text: 'À qui s’adresse-t-on, pour résoudre quel problème, et pourquoi nous plutôt qu’un autre ? Tant que la réponse n’est pas limpide en une phrase, aucune campagne ne la rendra claire.',
      },
      { t: 'h3', text: 'Soigner les points de contact' },
      {
        t: 'p',
        text: 'Site, fiche d’établissement, profils professionnels, réponses aux avis : ce sont eux que l’on consulte avant de vous contacter. Des informations à jour et cohérentes rassurent plus qu’un beau visuel.',
      },
      { t: 'h3', text: 'Mesurer pour ajuster' },
      {
        t: 'p',
        text: 'Savoir d’où viennent vos demandes, et lesquelles se transforment en clients, évite d’investir à l’aveugle. On commence petit, on regarde ce qui marche, et on amplifie—ensuite seulement.',
      },
    ]),
  },
]

const payload = await getPayload({ config })

for (const a of ARTICLES) {
  const author = await payload.find({
    collection: 'experts',
    where: { slug: { equals: a.authorSlug }, active: { equals: true } },
    limit: 1,
    depth: 0,
  })
  const authorId = author.docs[0]?.id
  if (!authorId) console.warn(`  ⚠ auteur introuvable (${a.authorSlug}) — article sans signature`)

  const data = {
    title: a.title,
    slug: a.slug,
    theme: a.theme,
    readingTime: a.readingTime,
    excerpt: a.excerpt,
    publishedAt: a.publishedAt,
    content: a.content,
    ...(authorId ? { author: authorId } : {}),
    _status: 'published',
  }

  const found = await payload.find({
    collection: 'articles',
    where: { slug: { equals: a.slug } },
    limit: 1,
    depth: 0,
  })

  if (found.docs[0]) {
    await payload.update({ collection: 'articles', id: found.docs[0].id, data: data as never })
    console.log(`Article mis à jour : ${a.slug}`)
  } else {
    await payload.create({ collection: 'articles', data: data as never })
    console.log(`Article créé : ${a.slug}`)
  }
}

console.log('Terminé.')
process.exit(0)
