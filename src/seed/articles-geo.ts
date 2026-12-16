/**
 * Renseigne, pour chaque article de la rubrique Ressources, le bloc
 * « L’essentiel de cet article » (points clés) et la FAQ (questions/réponses),
 * pour l’optimisation du référencement et des moteurs génératifs (GEO).
 *
 *   pnpm articles:geo
 *
 * Idempotent : chaque article est repéré par son slug ; on ne met à jour QUE
 * les champs keyPoints et faq (aucun autre champ, aucun autre contenu, aucun
 * réglage global n’est touché). Un article introuvable est simplement ignoré.
 */
import { getPayload } from 'payload'
import config from '@payload-config'

/** Apostrophes typographiques + espaces insécables avant ? ! : ; et dans « ». */
const fr = (s: string): string =>
  s
    .replace(/'/g, '’')
    .replace(/ ([?!:;»])/g, ' $1')
    .replace(/« /g, '« ')

type Geo = {
  slug: string
  keyPoints: string[]
  faq: { question: string; answer: string }[]
}

const DATA: Geo[] = [
  {
    slug: 'tresorerie-trois-leviers-avant-le-credit',
    keyPoints: [
      'Avant d\'emprunter, cherchez la trésorerie déjà immobilisée dans votre activité.',
      'Le poste clients est le premier gisement : facturez vite, demandez des acomptes, relancez avec méthode.',
      'Lissez les décaissements (mensualisation, échéances fournisseurs) pour éviter le découvert coûteux.',
      'Un plan de trésorerie à douze mois anticipe les tensions et vous met en position de force face au banquier.',
    ],
    faq: [
      {
        question: 'Faut-il toujours demander un crédit quand la trésorerie se tend ?',
        answer:
          'Pas forcément. Une partie du cash est souvent immobilisée dans le fonctionnement courant : factures en retard, acomptes non demandés, délais clients trop longs. Mieux vaut activer ces leviers internes avant de s\'endetter, et réserver le crédit aux besoins réellement structurels.',
      },
      {
        question: 'Quel est le levier le plus rapide à activer ?',
        answer:
          'Le poste clients. Facturer dès la prestation terminée, demander un acompte à la commande et relancer les impayés avec méthode libère de la trésorerie en quelques semaines, sans coût financier.',
      },
      {
        question: 'Qu\'est-ce qu\'un plan de trésorerie à douze mois ?',
        answer:
          'Un tableau prévisionnel des encaissements et des décaissements, mois par mois. Même simple, il montre les tensions avant qu\'elles arrivent et permet de négocier un financement sereinement plutôt que dans l\'urgence.',
      },
      {
        question: 'Lisser les décaissements, est-ce payer moins ?',
        answer:
          'Non : l\'objectif est de payer au bon rythme. Mensualiser l\'impôt et les charges, négocier les échéances fournisseurs ou étaler les gros achats évite les à-coups qui obligent à piocher dans un découvert coûteux.',
      },
    ],
  },
  {
    slug: 'reussir-integration-nouveau-collaborateur',
    keyPoints: [
      'Un recrutement réussi ne s\'arrête pas à la signature : les premières semaines décident de la suite.',
      'Préparez tout avant le premier jour (poste, accès, planning, référent) pour que le nouveau venu n\'attende pas.',
      'Cadrez des objectifs clairs à 30, 60 et 90 jours, avec des points réguliers.',
      'Une intégration soignée réduit le risque de départ précoce et fait gagner des mois de productivité.',
    ],
    faq: [
      {
        question: 'Pourquoi soigner l\'intégration alors que le recrutement est déjà fait ?',
        answer:
          'Parce qu\'un départ précoce coûte cher. On investit beaucoup pour trouver la bonne personne : la laisser se débrouiller le premier jour gâche cet effort. Une intégration soignée sécurise le recrutement et accélère la montée en autonomie.',
      },
      {
        question: 'Que préparer avant l\'arrivée du collaborateur ?',
        answer:
          'Le poste de travail, les accès informatiques, le planning des premières rencontres et un référent identifié. Un message d\'accueil envoyé avant le premier jour pose déjà un cadre rassurant.',
      },
      {
        question: 'Qu\'est-ce que le plan des 90 premiers jours ?',
        answer:
          'Des objectifs clairs à 30, 60 et 90 jours, assortis de points réguliers et d\'un retour honnête dans les deux sens. Le collaborateur sait où il va, et le dirigeant repère vite ce qui coince.',
      },
      {
        question: 'À quel moment se joue la réussite d\'un recrutement ?',
        answer:
          'Dans les premières semaines, pas à l\'entretien. Les trois premiers mois sont décisifs : c\'est là que se confirme, ou non, l\'adéquation entre le poste, l\'équipe et la personne recrutée.',
      },
    ],
  },
  {
    slug: 'visibilite-trois-fondations-avant-la-publicite',
    keyPoints: [
      'Investir en publicité sans base solide, c\'est remplir un seau percé.',
      'Clarifiez votre offre : à qui, pour quel problème, pourquoi vous — en une phrase.',
      'Soignez vos points de contact (site, fiche d\'établissement, avis) : c\'est ce qu\'on consulte avant de vous contacter.',
      'Mesurez d\'où viennent vos demandes pour amplifier ce qui marche, plutôt qu\'investir à l\'aveugle.',
    ],
    faq: [
      {
        question: 'Faut-il faire de la publicité pour se développer ?',
        answer:
          'Pas en premier. Avant d\'acheter de la visibilité, assurez-vous que ce que vous montrez convertit. Sinon, chaque euro dépensé amène des visiteurs qui repartent aussitôt.',
      },
      {
        question: 'Par quoi commencer avant une campagne ?',
        answer:
          'Par clarifier votre offre. Tant que vous ne pouvez pas dire en une phrase à qui vous vous adressez, pour résoudre quel problème et pourquoi vous plutôt qu\'un autre, aucune campagne ne la rendra claire.',
      },
      {
        question: 'Quels points de contact soigner en priorité ?',
        answer:
          'Le site, la fiche d\'établissement, les profils professionnels et les réponses aux avis. Des informations à jour et cohérentes rassurent davantage qu\'un beau visuel.',
      },
      {
        question: 'Comment savoir si mes efforts de visibilité fonctionnent ?',
        answer:
          'En mesurant d\'où viennent vos demandes et lesquelles se transforment en clients. On commence petit, on observe ce qui marche, puis on amplifie — ensuite seulement.',
      },
    ],
  },
  {
    slug: 'ceder-entreprise-familiale-calendrier',
    keyPoints: [
      'Transmettre son entreprise à ses enfants ne s\'improvise pas : comptez plusieurs années.',
      'Plus la transmission est anticipée, plus les options restent ouvertes.',
      'Donation progressive, pacte d\'associés, montage patrimonial : des outils à adapter à votre situation.',
      'La fiscalité et l\'accompagnement des repreneurs se préparent en amont, pas dans l\'urgence.',
    ],
    faq: [
      {
        question: 'Combien de temps faut-il pour préparer une transmission familiale ?',
        answer:
          'Plusieurs années. Entre la préparation, l\'optimisation fiscale et l\'accompagnement des repreneurs, une transmission sereine s\'anticipe largement, souvent sur cinq ans ou plus.',
      },
      {
        question: 'Pourquoi commencer tôt ?',
        answer:
          'Parce que l\'anticipation ouvre les options : donation progressive, pacte d\'associés, montage patrimonial adapté. Préparée trop tard, la cession subit la contrainte fiscale et calendaire au lieu de la maîtriser.',
      },
      {
        question: 'Quels sont les principaux outils d\'une transmission ?',
        answer:
          'La donation progressive des titres, le pacte d\'associés (dont le pacte Dutreil) et un montage patrimonial sur mesure. Le bon assemblage dépend de votre situation familiale et de la valeur de l\'entreprise.',
      },
      {
        question: 'La transmission familiale est-elle seulement une question fiscale ?',
        answer:
          'Non. La fiscalité compte, mais l\'accompagnement des repreneurs — formation, gouvernance, passage de relais — est tout aussi décisif pour la pérennité de l\'entreprise.',
      },
    ],
  },
  {
    slug: 'pret-bancaire-ou-levee-locale',
    keyPoints: [
      'Dette ou investisseurs : le choix dépend de votre rentabilité, de vos garanties et du contrôle souhaité.',
      'Le prêt bancaire préserve le capital mais exige des garanties et une capacité de remboursement.',
      'La levée locale apporte des fonds propres et un réseau, en échange d\'une part du capital.',
      'Les deux modes se combinent souvent selon l\'horizon du projet.',
    ],
    faq: [
      {
        question: 'Prêt bancaire ou levée de fonds : lequel choisir ?',
        answer:
          'Cela dépend de trois facteurs : votre rentabilité, les garanties que vous pouvez offrir et le contrôle que vous voulez garder. Un projet rentable et garanti penche vers la dette ; un projet de croissance rapide vers les fonds propres.',
      },
      {
        question: 'Quel est l\'avantage du prêt bancaire ?',
        answer:
          'Il préserve votre capital : vous ne cédez aucune part de l\'entreprise. En contrepartie, il exige des garanties et une capacité de remboursement démontrée dès les premières échéances.',
      },
      {
        question: 'Qu\'apporte une levée locale au-delà de l\'argent ?',
        answer:
          'Des fonds propres qui renforcent votre bilan, mais aussi un réseau et un accompagnement d\'investisseurs proches du territoire. En échange, vous ouvrez votre capital et partagez certaines décisions.',
      },
      {
        question: 'Peut-on combiner les deux ?',
        answer:
          'Oui. Beaucoup de tours de table associent fonds propres et dette selon l\'horizon du projet. Un courtier aide à doser le mélange et à présenter un dossier solide aux deux types de financeurs.',
      },
    ],
  },
  {
    slug: 'cyberattaque-trois-reflexes',
    keyPoints: [
      'Les TPE et PME sont des cibles : l\'attaque ne frappe pas que les grands groupes.',
      'Trois mesures simples réduisent fortement le risque, sans budget démesuré.',
      'Sauvegardes régulières, double authentification, sensibilisation des équipes.',
      'Prévenir coûte bien moins cher que remettre l\'activité en route après une attaque.',
    ],
    faq: [
      {
        question: 'Les petites entreprises sont-elles vraiment visées par les cyberattaques ?',
        answer:
          'Oui. Les TPE et PME sont des cibles privilégiées car souvent moins protégées. La majorité des attaques sont automatisées et ne choisissent pas leur victime selon sa taille.',
      },
      {
        question: 'Quelles sont les trois mesures prioritaires ?',
        answer:
          'Des sauvegardes régulières et testées, la double authentification sur les comptes sensibles, et la sensibilisation des équipes aux e-mails piégés. Ensemble, elles protègent l\'essentiel sans budget démesuré.',
      },
      {
        question: 'Pourquoi la double authentification est-elle si importante ?',
        answer:
          'Parce qu\'un mot de passe seul se vole ou se devine. La double authentification ajoute un second facteur (code, application) qui bloque l\'accès même lorsque le mot de passe est compromis.',
      },
      {
        question: 'La sensibilisation des équipes suffit-elle ?',
        answer:
          'Elle est indispensable mais pas suffisante seule. La plupart des attaques passent par une erreur humaine, comme un clic sur un lien piégé : former les équipes complète les mesures techniques, sans les remplacer.',
      },
    ],
  },
  {
    slug: 'premier-cadre-clauses-contrat',
    keyPoints: [
      'Recruter son premier cadre, c\'est sécuriser la relation dès le contrat.',
      'Période d\'essai, clause de non-concurrence, forfait jours : des clauses à cadrer précisément.',
      'Quelques clauses bien rédigées évitent des litiges longs et coûteux.',
      'Un contrat clair protège l\'entreprise comme le salarié.',
    ],
    faq: [
      {
        question: 'Quelles clauses ne pas oublier pour un premier cadre ?',
        answer:
          'La période d\'essai et ses conditions de renouvellement, la clause de non-concurrence et, pour un cadre autonome, la convention de forfait jours. Chacune doit être rédigée précisément pour être valable.',
      },
      {
        question: 'La clause de non-concurrence est-elle toujours valable ?',
        answer:
          'Seulement si elle est limitée dans le temps et l\'espace, justifiée par les intérêts de l\'entreprise et assortie d\'une contrepartie financière. Sans ces conditions, elle est nulle et n\'offre aucune protection.',
      },
      {
        question: 'Qu\'est-ce que le forfait jours ?',
        answer:
          'Un décompte du temps de travail en jours sur l\'année, réservé aux cadres autonomes. Il suppose un accord collectif applicable et un suivi réel de la charge de travail, sous peine de requalification.',
      },
      {
        question: 'Pourquoi faire relire le contrat par un avocat ?',
        answer:
          'Parce qu\'une clause mal rédigée est souvent pire qu\'une clause absente : elle donne une fausse sécurité. Quelques ajustements en amont évitent des contentieux longs et coûteux.',
      },
    ],
  },
  {
    slug: 'prospection-sans-directeur-commercial',
    keyPoints: [
      'Structurer ses ventes ne dépend pas d\'un recrutement lourd.',
      'Cibler, outiller, mesurer : trois étapes pour une organisation commerciale simple.',
      'Les ventes ne doivent plus reposer sur le seul dirigeant.',
      'Un directeur commercial à temps partagé pose le cadre sans le coût d\'un plein temps.',
    ],
    faq: [
      {
        question: 'Peut-on structurer sa prospection sans embaucher un directeur commercial ?',
        answer:
          'Oui. Une démarche commerciale se structure par étapes — cibler, outiller, mesurer — sans recrutement lourd. L\'enjeu est d\'abord la méthode, pas l\'effectif.',
      },
      {
        question: 'Par où commencer ?',
        answer:
          'Par le ciblage : définir précisément les clients à adresser en priorité. Prospecter tout le monde dilue l\'effort ; un ciblage clair rend chaque action plus efficace.',
      },
      {
        question: 'Qu\'est-ce qu\'un directeur commercial à temps partagé ?',
        answer:
          'Un professionnel expérimenté qui intervient quelques jours par mois pour poser l\'organisation commerciale, former et piloter — sans le coût d\'un recrutement à plein temps.',
      },
      {
        question: 'Comment ne plus faire reposer les ventes sur le dirigeant ?',
        answer:
          'En outillant la démarche (fichier de prospects, suivi des relances, indicateurs simples) et en mesurant les résultats. L\'organisation prend alors le relais de l\'intuition d\'une seule personne.',
      },
    ],
  },
  {
    slug: 'dirigeant-etes-vous-couvert',
    keyPoints: [
      'Le dirigeant est souvent le moins bien protégé de son entreprise.',
      'Prévoyance, mutuelle, retraite : trois sujets à regarder ensemble, pas séparément.',
      'Statut social, revenus et situation familiale déterminent les angles morts.',
      'Un bilan de protection évite les mauvaises surprises en cas d\'arrêt ou de coup dur.',
    ],
    faq: [
      {
        question: 'Pourquoi le dirigeant est-il souvent mal protégé ?',
        answer:
          'Parce qu\'il protège d\'abord son entreprise et ses salariés, en reportant sa propre couverture. Selon son statut (assimilé salarié ou travailleur indépendant), les protections obligatoires laissent des angles morts, surtout en prévoyance et en retraite.',
      },
      {
        question: 'Qu\'est-ce qu\'un bilan de protection sociale ?',
        answer:
          'Un état des lieux de votre couverture en cas d\'arrêt de travail, d\'invalidité ou de décès, au regard de vos revenus et de votre situation familiale. Il révèle l\'écart entre ce que vous percevriez réellement et vos besoins.',
      },
      {
        question: 'Prévoyance, mutuelle, retraite : faut-il les traiter séparément ?',
        answer:
          'Non. Ces trois sujets s\'articulent : optimiser la retraite sans sécuriser la prévoyance, ou l\'inverse, laisse des failles. Un regard d\'ensemble évite de payer deux fois ou de laisser un trou de garantie.',
      },
      {
        question: 'Quand faire ce bilan ?',
        answer:
          'Idéalement avant tout coup dur, puis à chaque étape clé : changement de statut, hausse de revenus, évolution familiale. C\'est en anticipant, pas dans l\'urgence, qu\'on ajuste efficacement sa protection.',
      },
    ],
  },
]

const payload = await getPayload({ config })

for (const a of DATA) {
  const found = await payload.find({
    collection: 'articles',
    where: { slug: { equals: a.slug } },
    limit: 1,
    depth: 0,
  })
  const doc = found.docs[0]
  if (!doc) {
    console.warn(`  ⚠ article introuvable (${a.slug}) — ignoré`)
    continue
  }
  await payload.update({
    collection: 'articles',
    id: doc.id,
    data: {
      keyPoints: a.keyPoints.map((p) => ({ point: fr(p) })),
      faq: a.faq.map((f) => ({ question: fr(f.question), answer: fr(f.answer) })),
    } as never,
  })
  console.log(`Article enrichi (essentiel + FAQ) : ${a.slug}`)
}

console.log('Terminé.')
process.exit(0)
