/** Contenus de départ, repris de la maquette validée (décembre 2026). */

export const families = [
  {
    slug: 'droit',
    name: 'Droit',
    icon: 'scale',
    tagline: 'Sécuriser vos décisions, vos contrats et votre transmission.',
    summary: 'Avocats, notaire',
  },
  {
    slug: 'chiffres',
    name: 'Chiffres et financement',
    icon: 'chart',
    tagline: 'Piloter, financer et valoriser votre entreprise.',
    summary: 'Comptabilité, finance, crédit',
  },
  {
    slug: 'protection',
    name: 'Protection et patrimoine',
    icon: 'umbrella',
    tagline: 'Protéger votre entreprise, votre famille et préparer l’avenir.',
    summary: 'Patrimoine, assurances',
  },
  {
    slug: 'equipe',
    name: 'Équipe et dirigeant',
    icon: 'users',
    tagline: 'Recruter, organiser et faire grandir les personnes.',
    summary: 'Recrutement, RH, paie, coaching',
  },
  {
    slug: 'developpement',
    name: 'Développement',
    icon: 'trend',
    tagline: 'Trouver de nouveaux relais de croissance et les outils qui suivent.',
    summary: 'Stratégie, ventes, marketing, IA',
  },
] as const

type P = [family: string, name: string, description: string, situations: string[]]
export const professions: P[] = [
  [
    'droit',
    'Avocat en droit des sociétés',
    'Structure votre entreprise et sécurise les opérations entre associés.',
    [
      'Vous créez, réorganisez ou cédez votre société',
      'Vous accueillez un associé ou un investisseur',
    ],
  ],
  [
    'droit',
    'Avocat en droit du travail',
    'Vous accompagne dans la relation avec vos salariés, du contrat au contentieux.',
    [
      'Vous recrutez, sanctionnez ou vous séparez d’un salarié',
      'Vous voulez sécuriser vos contrats et règlements',
    ],
  ],
  [
    'droit',
    'Notaire',
    'Organise la transmission et la protection de votre patrimoine, privé et professionnel.',
    [
      'Vous préparez une donation ou une transmission familiale',
      'Vous achetez ou réorganisez un bien immobilier',
    ],
  ],
  [
    'chiffres',
    'Expert-comptable',
    'Tient et analyse vos comptes, et vous aide à décider sur des chiffres fiables.',
    ['Vous voulez un tableau de bord clair', 'Vous préparez un financement ou une cession'],
  ],
  [
    'chiffres',
    'DAF à temps partagé',
    'Pilote vos finances quelques jours par mois, comme un directeur financier.',
    ['Votre trésorerie devient difficile à anticiper', 'Vous grandissez sans service financier'],
  ],
  [
    'chiffres',
    'Courtier en crédit',
    'Met les banques en concurrence et négocie vos financements.',
    ['Vous financez un local, un outil ou une acquisition', 'Vous voulez renégocier vos prêts'],
  ],
  [
    'chiffres',
    'Cessions et reprises d’entreprises',
    'Trouve, qualifie et approche les repreneurs, ou les entreprises à reprendre.',
    [
      'Vous envisagez de vendre dans les prochaines années',
      'Vous cherchez une entreprise à racheter',
    ],
  ],
  [
    'protection',
    'Ingénierie patrimoniale',
    'Fait le lien entre votre patrimoine privé et professionnel, et optimise l’ensemble.',
    [
      'Vous voulez préparer votre retraite ou une cession',
      'Vous cherchez à organiser votre patrimoine',
    ],
  ],
  [
    'protection',
    'Courtier en assurances de biens',
    'Vérifie que vos locaux, votre matériel et vos responsabilités sont bien couverts.',
    [
      'Vous ouvrez un site ou investissez dans du matériel',
      'Vos contrats n’ont pas été revus depuis longtemps',
    ],
  ],
  [
    'protection',
    'Courtier en protection sociale et retraite',
    'Protège le dirigeant et ses salariés : prévoyance, mutuelle, retraite.',
    [
      'Vous n’êtes pas sûr d’être couvert en cas de coup dur',
      'Vous mettez en place une mutuelle d’entreprise',
    ],
  ],
  [
    'equipe',
    'Agence de recrutement',
    'Définit le poste et trouve les bons candidats, y compris les profils rares.',
    ['Vous recrutez un cadre ou un poste clé', 'Vos annonces ne donnent rien'],
  ],
  [
    'equipe',
    'Conseil RH',
    'Structure vos pratiques RH : entretiens, compétences, organisation.',
    [
      'Votre équipe grandit plus vite que votre organisation',
      'Vous voulez fidéliser vos collaborateurs',
    ],
  ],
  [
    'equipe',
    'Conseil RH · paie',
    'Sécurise votre paie et l’application de votre convention collective.',
    ['Vous embauchez vos premiers salariés', 'Vous voulez externaliser la paie'],
  ],
  [
    'equipe',
    'Coaching de dirigeant',
    'Accompagne le dirigeant dans ses décisions, sa posture et ses changements de cap.',
    [
      'Vous traversez une phase de croissance ou de doute',
      'Vous voulez prendre du recul sur votre rôle',
    ],
  ],
  [
    'developpement',
    'Consultant en stratégie',
    'Clarifie votre positionnement et vos priorités, et vous aide à les tenir.',
    ['Votre activité plafonne', 'Vous hésitez entre plusieurs pistes de développement'],
  ],
  [
    'developpement',
    'Directeur commercial à temps partagé',
    'Structure votre prospection et votre équipe commerciale, quelques jours par mois.',
    ['Vos ventes dépendent trop de vous', 'Vous voulez organiser une vraie démarche commerciale'],
  ],
  [
    'developpement',
    'Marketing, Communication & IA',
    'Rend votre offre visible auprès des bonnes cibles, et vous aide à intégrer l’intelligence artificielle dans votre entreprise.',
    [
      'Votre image ne reflète plus votre entreprise',
      'Vous lancez une offre ou un site',
      'Vous voulez gagner du temps grâce à l’IA',
    ],
  ],
  [
    'developpement',
    'Informatique et infrastructure',
    'Met en place des outils fiables et sécurisés, qui suivent votre croissance.',
    ['Vous craignez une panne ou une cyberattaque', 'Vos outils ne suivent plus votre activité'],
  ],
  [
    'developpement',
    'Consultant QSE',
    'Vous accompagne en qualité, sécurité et environnement, jusqu’aux certifications.',
    ['Un client vous demande une certification', 'Vous voulez structurer vos process'],
  ],
]

export const groups = [
  {
    slug: 'erstein',
    name: 'Unalia Erstein',
    city: 'Erstein',
    status: 'actif',
    historic: true,
    intro:
      'Le premier groupe du réseau. Ses membres se retrouvent à La Maison du Conseil & du Patrimoine, entre Strasbourg et Colmar.',
    place: {
      name: 'La Maison du Conseil & du Patrimoine',
      address: '6 rue du Printemps, 67150 Erstein',
      url: 'https://maison-conseil-patrimoine.fr',
    },
    location: { lat: 48.422, lng: 7.663 },
  },
  {
    slug: 'strasbourg',
    name: 'Unalia Strasbourg',
    city: 'Strasbourg',
    status: 'creation',
    historic: false,
    intro:
      'Le groupe se constitue : premiers petits-déjeuners découverte et recrutement des expertises.',
    location: { lat: 48.573, lng: 7.752 },
  },
  {
    slug: 'annecy',
    name: 'Unalia Annecy',
    city: 'Annecy',
    status: 'creation',
    historic: false,
    intro:
      'Le groupe se constitue autour de son référent : cartographie des expertises recherchées.',
    location: { lat: 45.899, lng: 6.129 },
  },
] as const

type F = [pages: string[], q: string, a: string]
export const faqs: F[] = [
  [
    ['expertises', 'besoin'],
    'Je ne sais pas quel expert appeler.',
    'C’est le principe d’Unalia : exposez votre besoin, le groupe vous oriente vers le bon membre, ou vers plusieurs si votre sujet touche plusieurs métiers.',
  ],
  [
    ['expertises'],
    'Toutes ces expertises sont-elles présentes dans chaque groupe ?',
    'Non. Chaque groupe réunit les métiers de son territoire, avec un seul professionnel par métier. Si l’expertise dont vous avez besoin manque localement, nous vous orientons vers un membre d’un autre groupe Unalia.',
  ],
  [
    ['expertises'],
    'Faire appel à un expert Unalia coûte-t-il plus cher ?',
    'Non. La prise de contact est gratuite et chaque expert facture ses prestations comme il le ferait en direct. Aucune commission n’est versée entre membres sur une recommandation.',
  ],
  [
    ['besoin'],
    'Mes informations restent-elles confidentielles ?',
    'Oui. Votre demande n’est transmise qu’aux experts concernés, avec votre accord, et ne sert à aucune autre fin.',
  ],
  [
    ['reseau', 'rejoindre'],
    'Qui peut rejoindre un groupe Unalia ?',
    'Les professionnels indépendants du conseil aux entreprises et du développement patrimonial qui dirigent leur propre structure et sont implantés sur le territoire du groupe.',
  ],
  [
    ['reseau', 'rejoindre'],
    'Mon métier est déjà représenté dans le groupe. Que se passe-t-il ?',
    'Chaque groupe ne compte qu’un seul professionnel par métier. Nous vous orientons alors vers un autre groupe Unalia, ou vers un groupe en création près de chez vous.',
  ],
  [
    ['reseau', 'rejoindre'],
    'Quel engagement de temps cela représente-t-il ?',
    'Un petit-déjeuner tous les 15 jours, de 7h30 à 9h00, un One to One par mois avec un autre membre, et la participation aux 3 à 4 events organisés chaque année.',
  ],
  [
    ['reseau', 'referent', 'groupes'],
    'Il n’y a pas de groupe près de chez moi. Puis-je en créer un ?',
    'Oui : vous pouvez devenir référent Unalia de votre territoire. Aucun droit d’entrée ni cotisation n’est demandé au référent, et le réseau vous accompagne dans le lancement.',
  ],
  [
    ['events'],
    'Qui peut participer aux events ?',
    'Les events sont ouverts aux dirigeants et décideurs du territoire, membres ou non. Certains sont réservés aux invités des membres.',
  ],
]

/* --- Events (repris de la maquette) ------------------------------------- */

/** Construit un état d'éditeur Lexical minimal à partir de blocs simples. */
type Block = { t: 'p' | 'h3'; text: string }
const textNode = (text: string) => ({
  type: 'text',
  text,
  format: 0,
  style: '',
  mode: 'normal',
  detail: 0,
  version: 1,
})
export const rt = (blocks: Block[]) => ({
  root: {
    type: 'root',
    format: '',
    indent: 0,
    version: 1,
    direction: 'ltr',
    children: blocks.map((b) =>
      b.t === 'h3'
        ? {
            type: 'heading',
            tag: 'h3',
            format: '',
            indent: 0,
            version: 1,
            direction: 'ltr',
            children: [textNode(b.text)],
          }
        : {
            type: 'paragraph',
            format: '',
            indent: 0,
            version: 1,
            direction: 'ltr',
            textFormat: 0,
            children: [textNode(b.text)],
          },
    ),
  },
})

export type SeedEvent = {
  slug: string
  title: string
  group: string
  date: string
  format: string
  place?: string
  excerpt: string
  content: ReturnType<typeof rt>
}

export const events: SeedEvent[] = [
  {
    slug: 'inauguration-la-maison',
    title: 'Une bâtisse, un territoire, l’entrepreneuriat au cœur',
    group: 'erstein',
    date: '2024-10-17T18:30:00.000Z',
    format: 'Inauguration',
    place: 'La Maison du Conseil & du Patrimoine, Erstein',
    excerpt: 'Plus de 90 partenaires et entrepreneurs réunis pour l’ouverture de La Maison.',
    content: rt([
      {
        t: 'p',
        text: 'Le jeudi 17 octobre 2024, plus de 90 partenaires, entrepreneurs et professions indépendantes se sont retrouvés à Erstein pour inaugurer La Maison du Conseil & du Patrimoine.',
      },
      { t: 'h3', text: 'Un lieu pour les entrepreneurs et les entreprises' },
      {
        t: 'p',
        text: 'Cette soirée a marqué le lancement officiel d’un réseau orienté conseil aux entreprises et développement patrimonial, installé dans une bâtisse de 1897 entre Strasbourg et Colmar.',
      },
      { t: 'h3', text: 'Un moment fondateur' },
      {
        t: 'p',
        text: 'Les membres du groupe ont présenté leurs métiers et leur façon de travailler ensemble, avant un cocktail avec les invités. C’est de ce modèle qu’est né Unalia.',
      },
    ]),
  },
  {
    slug: 'speed-business-meeting',
    title: 'Speed business meeting : venez rencontrer vos experts',
    group: 'erstein',
    date: '2024-09-02T18:30:00.000Z',
    format: 'Rencontres',
    place: 'La Maison du Conseil & du Patrimoine, Erstein',
    excerpt: 'Des rendez-vous express entre dirigeants et membres du groupe.',
    content: rt([
      {
        t: 'p',
        text: 'Une série de rendez-vous courts entre dirigeants et membres du groupe, pour faire connaissance et repérer les expertises utiles à son entreprise.',
      },
    ]),
  },
  {
    slug: 'tpe-pme-oser-grandir',
    title: 'De la TPE à la PME : oser grandir ?',
    group: 'erstein',
    date: '2023-09-29T18:30:00.000Z',
    format: 'Ateliers',
    place: 'Erstein',
    excerpt: 'Trois ateliers : stratégie et innovation, ressources humaines, règlementation.',
    content: rt([
      {
        t: 'p',
        text: 'Une soirée en trois ateliers pour aider les dirigeants à franchir un cap : stratégie et innovation, ressources humaines, règlementation.',
      },
    ]),
  },
]

export const nationalTeam = [
  {
    name: 'Sébastien Vonesch',
    role: 'Fondateur',
    description: 'Donne le cap : vision, valeurs, process et standards communs.',
  },
  {
    name: 'Maïté Debled',
    role: 'Coordinatrice',
    description: 'Accompagne les référents et fait circuler les bonnes pratiques.',
  },
  {
    name: 'Christel Gillet',
    role: 'Assistante administrative',
    description: 'Adhésions, facturation, invitations et annuaire des membres.',
  },
]
