/**
 * Importe les vrais experts du groupe Erstein (Cercle de La Maison du Conseil
 * & du Patrimoine) et masque les experts « placeholder » du seed initial.
 *
 *   pnpm erstein:experts
 *
 * Idempotent : chaque expert est repéré par son slug « erstein-<nom> » ; les
 * experts déjà présents sont mis à jour, pas dupliqués. Les experts du groupe
 * qui ne font pas partie de cette liste sont désactivés (masqués de la grille)
 * sans être supprimés — pour ne pas casser les auteurs d'articles éventuels.
 *
 * Ne touche QUE la collection « experts » : aucun réglage global n'est modifié.
 *
 * Chaque expert est rattaché à un métier existant (pour son classement par
 * famille) ; son intitulé exact est porté par le champ « role » (affiché tel
 * quel sous le nom). La photo est référencée par URL externe (champ
 * « photoUrl ») tant que le stockage média (S3) n'est pas configuré en prod.
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { rt } from './data'

const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

/** nom affiché · intitulé exact (role) · métier de rattachement (pour la famille) · photo (URL) */
type E = { name: string; role: string; profession: string; photoUrl: string }

const UP = 'https://maison-conseil-patrimoine.fr/site/wp-content/uploads'

/** Bio + contact de chaque expert (récupérés sur les fiches maison-conseil-patrimoine.fr). */
const INFO: Record<string, { bio: string; email: string; phone: string; linkedin: string }> = {
  "Thiffany LANAUD": {
    "bio": "Experte-comptable au sein d’un cabinet d’expertise comptable, j’accompagne les entrepreneurs et les dirigeants à chaque étape de la vie de leur entreprise. De la création au développement de leur activité, je leur apporte une expertise comptable et une vision stratégique, dans une relation de proximité fondée sur l’écoute, la confiance et la disponibilité. Mon objectif est de les aider à prendre les bonnes décisions et à piloter leur entreprise avec sérénité.",
    "email": "t.lanaud@auditconseils.fr",
    "phone": "06 28 59 79 72",
    "linkedin": ""
  },
  "Nathalie ANDRES": {
    "bio": "Expert en Assurances de Dommages (IARD) pour les particuliers et les professionnels, j’ai pour mission de protéger votre quotidien, sécuriser votre avenir et pérenniser votre activité. Agent général Abeille Assurances depuis 2016 et courtier indépendant, j’allie la solidité d’une compagnie historique à la flexibilité du courtage. Mon approche repose sur un audit rigoureux et un accompagnement sur mesure pour garantir une couverture optimale au juste prix pour les risques professionnels (Multirisque, RC Pro, Flotte…)",
    "email": "n-andres@abeille-assurances.com",
    "phone": "06 08 35 35 82",
    "linkedin": ""
  },
  "Matthieu SCHUCK": {
    "bio": "J’accompagne les PME et TPE dans la gestion RH au quotidien : conformité, droit et dialogue social, formation, prévention des risques, qualité de vie au travail et marque employeur.",
    "email": "contact@matthieuschuck.com",
    "phone": "07 67 90 05 08",
    "linkedin": ""
  },
  "Maïté DEBLED": {
    "bio": "Impulsologue indépendante, j’accompagne les dirigeants confrontés à des enjeux de pression, de prise de décision et d’exposition permanente, afin de renforcer leur justesse de posture et la qualité de leur impact. Mon approche vise à rééquilibrer le “faire” et l’“être”, en intégrant les dimensions conscientes, inconscientes et corporelles, ainsi que l’influence des environnements de travail sur la performance et la clarté mentale. J’interviens lors de périodes de transformation, dès l’apparition de signes d’épuisements, quand le frein n’est plus technique mais humain. J’aide ainsi les dirigeants à retrouver de l’espace, de l’énergie et une vision plus alignée, pour exercer leur leadership avec davantage de sérénité, de cohérence, de discernement et de puissance d’action.",
    "email": "maite.debled@outlook.fr",
    "phone": "06 76 47 01 49",
    "linkedin": ""
  },
  "Damien BÉRANGER": {
    "bio": "À travers des diagnostics, de l’accompagnement managérial et des formations, j’aide les entreprises à structurer leur démarche de prévention et à faire de la sécurité au travail un levier de performance durable.",
    "email": "damien.beranger@alsacehseconseil.fr",
    "phone": "06 87 17 74 51",
    "linkedin": ""
  },
  "Régis GUVEN": {
    "bio": "Gee est un cabinet alsacien indépendant créé en 2021 par Régis GUVEN suite à la crise du CoViD. Fort d’un panel de 24 fournisseurs partenaires, le cabinet est capable d’accompagner tous les professionnels qui souhaite un réel allié dans l’énergie. Son service étant assumé par les fournisseurs, le courtage en énergie devient une solution efficace pour la compétitivité des contrats d’énergie de ses clients. Gee s’occupe de tout, de la réalisation des négociations à la contractualisation, passant par la résiliation du contrat actuel, pour devenir l’unique interlocuteur de l’énergie.",
    "email": "regis@geefrance.com",
    "phone": "07 61 14 15 67",
    "linkedin": ""
  },
  "Elena FRIEDRICH": {
    "bio": "Nous avons pour mission d’offrir un service personnalisé à chaque entreprise et candidat, en répondant à vos besoins spécifiques. Grâce à une approche sur-mesure et des processus transparents, nous vous accompagnons avec professionnalisme pour garantir votre réussite.",
    "email": "elena@lna-conseil.fr",
    "phone": "06 89 45 13 27",
    "linkedin": "https://www.linkedin.com/in/elenafriedrich8/"
  },
  "Audrey BRAUN": {
    "bio": "Réactivité & efficacité ! Nous comprenons l’importance de répondre rapidement aux besoins de nos clients et de fournir des solutions efficaces pour atteindre leurs objectifs de marketing en ligne. Notre agence se veut résolument proche de ses clients, où le respect et la confiance sont les garants de nos échanges.",
    "email": "audrey@abcm.io",
    "phone": "06 66 99 19 55",
    "linkedin": "https://www.linkedin.com/in/audreybraun/"
  },
  "Jonathan CARL": {
    "bio": "SYNCRONE AVOCATS est un cabinet d’avocats intervenant en droit des affaires, qui accompagne les entreprises et leurs dirigeants dans leurs projets de développement tout en leur permettant d’éviter les risques inhérents à leurs activités. Les équipes du Cabinet SYNCRONE AVOCATS assistent leurs clients dans un esprit de confiance, de disponibilité et d’écoute.",
    "email": "j.carl@syncrone-avocats.fr",
    "phone": "07 62 04 64 72",
    "linkedin": "https://www.linkedin.com/in/jonathan-carl-4b2688136"
  },
  "Frédéric ZAHN": {
    "bio": "Notre seul objectif, éclairer la prise de décision et accompagner les entrepreneurs en toute transparence, indépendance et confiance.",
    "email": "zahn.frederic@msimond.fr",
    "phone": "06 11 26 13 31",
    "linkedin": "https://www.linkedin.com/in/frédéric-zahn-255bab250/"
  },
  "Hélène VOISIN": {
    "bio": "Notre cabinet se veut résolument proche de ses clients, où le respect et la confiance sont les garants de nos échanges.",
    "email": "h.voisin@ademis-patrimoine.com",
    "phone": "07 60 75 20 14",
    "linkedin": "https://www.linkedin.com/in/helenevoisin/"
  },
  "Florian CHRISTMANN": {
    "bio": "Le conseil primera toujours sur les produits et chaque situation unique trouvera une réponse tout aussi unique, telle est la vocation de notre cabinet.",
    "email": "f.christmann@ademis-patrimoine.com",
    "phone": "06 42 24 84 96",
    "linkedin": "https://www.linkedin.com/in/florian-christmann/"
  },
  "Vanessa BASLI-LEININGER": {
    "bio": "Vanessa Basli-Leininger et son équipe proposent aux entreprises des solutions concrètes et pragmatiques en réponse à leur gestion des Ressources Humaines.",
    "email": "vanessa.basli@experielles.com",
    "phone": "06 63 66 78 15",
    "linkedin": ""
  },
  "Caroline BENSMIHAN": {
    "bio": "« Il n’y a point de hasard ». Forte de cette devise, Caroline BENSMIHAN saura vous conseiller dans la rédaction des actes ou la défense de vos intérêts avec toute la finesse et la stratégie qui font son succès.",
    "email": "",
    "phone": "03 90 40 27 70",
    "linkedin": ""
  },
  "Sébastien VONESCH": {
    "bio": "En tant que Dirigeant ou profession libérale, nous vous accompagnons sur les thématiques de protection sociale complémentaire et de retraite pour vous et vos salariés. Notre mission : trouver la meilleure solution parmi nos 30 compagnies partenaires, vous accompagner durablement sur ces sujets.",
    "email": "contact@alsaceprotectionsociale.fr",
    "phone": "03 88 21 96 48",
    "linkedin": ""
  }
}

const DETAILS: Record<string, { company: string; experience: string; expertise: string[] }> = {
  'Audrey BRAUN': { company: 'ABCM Performances', experience: '10 ans', expertise: ['Marketing digital - réseaux sociaux', 'Communication digitale', 'WEB - référencement - IA', 'Publicité en ligne', 'Formations'] },
  'Caroline BENSMIHAN': { company: 'Law Strasbourg Erstein Obernai', experience: '22 ans', expertise: ['Droit immobilier', 'Droit du travail', 'Droit des affaires'] },
  'Damien BÉRANGER': { company: 'Alsace HSE Conseil', experience: '23', expertise: ['Management de la santé et sécurité au travail', 'Diagnostic et structuration de démarches HSE', 'Prévention des risques professionnels', 'Formation et accompagnement des dirigeants et des managers'] },
  'Elena FRIEDRICH': { company: 'LNA Conseil', experience: '7 ans', expertise: ['Audit & Expertise comptable - Finance, comptabilité, paie', 'Juridique, cabinets d\'avocats', 'Supply-chain et achats - assistanat et administration des ventes - services supports', 'Ingénieurs & technicien de l\'industrie', 'Construction & Immobilier'] },
  'Florian CHRISTMANN': { company: 'Ademis patrimoine', experience: '9', expertise: ['Allocation d’actifs', 'Ingénierie financière', 'Stratégie d’investissements', 'Gestion de trésorerie', 'Planification financière'] },
  'Frédéric ZAHN': { company: 'Michel Simond', experience: '37 dont 28 comme chef d’entreprise d’une pme de 20 salariés', expertise: ['Valorisation', 'Etude de propositions', 'Mise en relation', 'Négociation', 'Suivi jusqu’au closing'] },
  'Hélène VOISIN': { company: 'Ademis patrimoine', experience: '6', expertise: ['Ingénierie patrimoniale', 'Planification patrimoniale', 'Conseils juridiques', 'Optimisation fiscale', 'Transmission successorale'] },
  'Jonathan CARL': { company: 'Syncrone Avocats', experience: '4', expertise: ['Conseil aux entreprises et aux dirigeants', 'Création / cession / transmission d’entreprise', 'Développement et restructuration de groupe', 'Prévention des risques économiques – procédures collectives', 'Prévention des risques pénaux – compliance'] },
  'Maïté DEBLED': { company: 'PULS', experience: 'Manager pendant 20 ans, je crée Pul\'S Donnez du Sens à vos Projets en 2019', expertise: ['Alignement du dirigeant', 'Leadership incarné', 'Clarté décisionnelle', 'Énergie & stabilité émotionnelle', 'Environnement de performance'] },
  'Matthieu SCHUCK': { company: 'Matthieu SCHUCK', experience: '+20 ans', expertise: ['Conseil RH', 'Coaching individuel', 'Coaching de groupe', 'Bilan de compétences', 'Rigueur - Pragmatisme - Simplicité - Bonne humeur'] },
  'Nathalie ANDRES': { company: 'Abeille Assurances', experience: '16 ans d\'expertise dans le domaine et Agent général depuis 2016', expertise: ['Proximité', 'Réactivité', 'Audit', 'Solutions sur mesure', 'Expertise Dommage - IARD'] },
  'Régis GUVEN': { company: 'GEE', experience: '11', expertise: ['Courtage en énergie', 'Fiscalité énergétique', 'Certificat d\'économie d\'énergie (CEE)', 'Certificat production biogaz (CPB)', 'Panneaux photovoltaïques (PV)'] },
  'Sébastien VONESCH': { company: 'Alsace Protection Sociale', experience: '22 ans', expertise: ['Complémentaire Santé', 'Prévoyance', 'Retraite', 'Epargne Salariale', 'Conseil retraite - liquidation retraite'] },
  'Thiffany LANAUD': { company: 'AUDIT CONSEILS', experience: '12 ans', expertise: ['Expertise comptable.', 'Stratégie : une vision globale pour aider les dirigeants à prendre les bonnes décisions et à construire l\'avenir de leur activité.', 'Proximité : une relation fondée sur l\'écoute, la disponibilité et la confiance.', 'Création d\'entreprise.'] },
  'Vanessa BASLI-LEININGER': { company: 'Experielles ressources humaines', experience: '10 ans en tant que Responsable Comptable en cabinet d’expertise-comptable, 7 ans en tant Responsable RH généraliste en entreprise et depuis 2017, Dirigeante et fondatrice d’EXPERIELLES RESSOURCES HUMAINES', expertise: ['Externalisation de la gestion de la paie et/ou de l’administration du personnel', 'Conseil et support à l’organisation de l’administration du personnel', 'Formation et accompagnement dans la mise en place et l’utilisation au quotidien du logiciel SILAEXPERT', 'Formation des salariés des entreprises ou des cabinets d’expertise-comptable sur la gestion de la paie', 'Accompagnement sur divers sujets RH : mise en conformité de l’entreprise en matière sociale, mise en place des élections CSE, BDESE, politique de rémunérations, conduite des entretiens professionnels...'] },
}

const EXPERTS: E[] = [
  {
    name: 'Thiffany LANAUD',
    role: 'Experte-comptable',
    profession: 'Expert-comptable',
    photoUrl: `${UP}/2026/09/Tiffany-Lanaud-photo.jpg`,
  },
  {
    name: 'Nathalie ANDRES',
    role: 'Assurance Dommages & Risques d’entreprises',
    profession: 'Courtier en assurances de biens',
    photoUrl: `${UP}/2026/05/Nathalie-Andres-nb.jpg`,
  },
  {
    name: 'Matthieu SCHUCK',
    role: 'RRH externalisé et coach professionnel certifié',
    profession: 'Conseil RH',
    photoUrl: `${UP}/2026/03/Matthieu-Schuck-photo-scaled.jpg`,
  },
  {
    name: 'Maïté DEBLED',
    role: 'Impulsologue indépendante',
    profession: 'Coaching de dirigeant',
    photoUrl: `${UP}/2026/03/photo-Maite-NB-scaled.jpg`,
  },
  {
    name: 'Damien BÉRANGER',
    role: 'Consultant en prévention des risques, sécurité au travail et performance',
    profession: 'Consultant QSE',
    photoUrl: `${UP}/2026/03/Damien-Beranger-portrait_noir_blanc.jpg`,
  },
  {
    name: 'Régis GUVEN',
    role: 'Courtage en énergie',
    profession: 'Courtier en crédit',
    photoUrl: `${UP}/2026/03/Regis-Guven-ok-e1773308377720.png`,
  },
  {
    name: 'Elena FRIEDRICH',
    role: 'Cabinet de recrutement multi-spécialisé',
    profession: 'Agence de recrutement',
    photoUrl: `${UP}/2026/06/Elena_ok-nb-scaled.jpg`,
  },
  {
    name: 'Audrey BRAUN',
    role: 'Communication et marketing digital',
    profession: 'Marketing, Communication & IA',
    photoUrl: `${UP}/2024/12/braun-a-photo-1224.png`,
  },
  {
    name: 'Jonathan CARL',
    role: 'Avocat',
    profession: 'Avocat en droit des sociétés',
    photoUrl: `${UP}/2024/10/Capture-decran-2024-12-19-102606.png`,
  },
  {
    name: 'Frédéric ZAHN',
    role: 'Consultant en cession et reprise de commerces et d’entreprises',
    profession: 'Cessions et reprises d’entreprises',
    photoUrl: `${UP}/2023/06/zahn_frederic.jpg`,
  },
  {
    name: 'Hélène VOISIN',
    role: 'Conseillère en stratégies patrimoniales',
    profession: 'Ingénierie patrimoniale',
    photoUrl: `${UP}/2025/02/Edifice-Photo.com-Portraits-031-Modifier-scaled-e1739950993263.jpg`,
  },
  {
    name: 'Florian CHRISTMANN',
    role: 'Conseiller en stratégies patrimoniales',
    profession: 'Ingénierie patrimoniale',
    photoUrl: `${UP}/2025/02/Edifice-Photo.com-Portraits-026-scaled-e1739951139177.jpg`,
  },
  {
    name: 'Vanessa BASLI-LEININGER',
    role: 'Responsable paie et administration du personnel',
    profession: 'Conseil RH · paie',
    photoUrl: `${UP}/2023/04/Image1.jpg`,
  },
  {
    name: 'Caroline BENSMIHAN',
    role: 'Avocate',
    profession: 'Avocat en droit du travail',
    photoUrl: `${UP}/2023/04/Caroline_BENSMIHAN_nb-1.jpg`,
  },
  {
    name: 'Sébastien VONESCH',
    role: 'Expert retraite et protection sociale – courtier en assurances',
    profession: 'Courtier en protection sociale et retraite',
    photoUrl: `${UP}/2023/04/Sebastien_VONESCH_nb.jpg`,
  },
]

const payload = await getPayload({ config })

const group = (
  await payload.find({ collection: 'groups', where: { slug: { equals: 'erstein' } }, limit: 1 })
).docs[0]
if (!group) throw new Error('Groupe « erstein » introuvable.')

async function professionId(name: string): Promise<number | string> {
  const slug = slugify(name)
  const res = await payload.find({
    collection: 'professions',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  if (!res.docs[0]) throw new Error(`Métier introuvable : « ${name} » (slug ${slug}).`)
  return res.docs[0].id
}

// 1) Désactiver tous les experts actuels du groupe (placeholders inclus).
const current = await payload.find({
  collection: 'experts',
  where: { group: { equals: group.id } },
  limit: 500,
  depth: 0,
})
for (const e of current.docs) {
  if (e.active) await payload.update({ collection: 'experts', id: e.id, data: { active: false } })
}

// 2) Créer / mettre à jour les vrais experts (actifs).
let created = 0
let updated = 0
for (const x of EXPERTS) {
  const slug = `erstein-${slugify(x.name)}`
  const profession = await professionId(x.profession)
  const info = INFO[x.name]
  const det = DETAILS[x.name]
  const data = {
    name: x.name,
    slug,
    role: x.role,
    photoUrl: x.photoUrl,
    group: group.id,
    profession,
    active: true,
    ...(det?.company ? { company: det.company } : {}),
    ...(det?.experience ? { experience: det.experience } : {}),
    ...(det?.expertise?.length ? { expertise: det.expertise.join('\n') } : {}),
    ...(info?.bio ? { bio: rt([{ t: 'p', text: info.bio }]) } : {}),
    contact: {
      email: info?.email || undefined,
      phone: info?.phone || undefined,
      linkedin: info?.linkedin || undefined,
    },
  } as never
  const found = await payload.find({
    collection: 'experts',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  if (found.docs[0]) {
    await payload.update({ collection: 'experts', id: found.docs[0].id, data })
    updated++
  } else {
    await payload.create({ collection: 'experts', data })
    created++
  }
}

payload.logger.info(
  `Experts Erstein : ${created} créés, ${updated} mis à jour, ${current.docs.length} experts existants passés en revue.`,
)
process.exit(0)
