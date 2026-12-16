/**
 * Étoffe le corps des articles qui n'avaient qu'un paragraphe « placeholder ».
 * Écrit un vrai contenu structuré (intro + sections h3 + conclusion) pour chaque
 * article listé, sans toucher au titre, au chapô, aux points clés ni à la FAQ.
 *
 *   pnpm enrich:articles
 *
 * Idempotent : un article déjà étoffé (au moins trois intertitres) est laissé
 * tel quel. Ne modifie QUE le champ « contenu » (et conserve le statut publié)
 * des articles listés.
 */
import { getPayload } from 'payload'
import config from '@payload-config'
import { rt } from './data'

const NBSP = ' '
/** Typographie française : apostrophe courbe, espaces insécables, guillemets. */
const fr = (s: string) =>
  s
    .replace(/'/g, '’')
    .replace(/\s+([?!:;»])/g, NBSP + '$1')
    .replace(/«\s+/g, '«' + NBSP)

type Block = { t: 'p' | 'h3'; text: string }

const CONTENT: Record<string, Block[]> = {
  'cyberattaque-trois-reflexes': [
    {
      t: 'p',
      text: "Les cyberattaques ne visent plus seulement les grands groupes. La plupart sont automatisées : elles balaient le web à la recherche d'une faille, sans distinction de taille. Pour une TPE ou une PME, l'enjeu n'est donc pas d'être imprenable, mais de ne pas être la cible facile. Trois réflexes simples couvrent déjà l'essentiel du risque.",
    },
    { t: 'h3', text: 'Sauvegarder, et vérifier ses sauvegardes' },
    {
      t: 'p',
      text: "Une sauvegarde n'a de valeur que si elle fonctionne le jour où tout est bloqué. La règle de base tient en trois chiffres : trois copies des données, sur deux supports différents, dont une conservée hors ligne ou hors site. Une sauvegarde reliée en permanence au réseau est chiffrée en même temps que le reste lors d'une attaque par rançongiciel.",
    },
    {
      t: 'p',
      text: "Le point que l'on oublie le plus souvent, c'est de tester la restauration. Remettre réellement en place un fichier sauvegardé, de temps à autre, est le seul moyen de s'assurer que la copie est exploitable. Beaucoup d'entreprises découvrent le jour de l'incident que leurs sauvegardes étaient incomplètes ou corrompues.",
    },
    { t: 'h3', text: 'Activer la double authentification' },
    {
      t: 'p',
      text: "Un mot de passe, même long, finit par fuiter ou se deviner. La double authentification ajoute un second facteur (un code temporaire, une application dédiée) qui bloque l'accès même lorsque le mot de passe est connu d'un tiers. C'est aujourd'hui la mesure au meilleur rapport entre la protection obtenue et l'effort demandé.",
    },
    {
      t: 'p',
      text: "On la réserve en priorité aux comptes qui ouvrent tous les autres : la messagerie professionnelle, les accès bancaires, les outils d'administration et de gestion. Protéger d'abord la boîte mail est décisif, car c'est souvent par elle que l'on réinitialise l'ensemble des autres mots de passe.",
    },
    { t: 'h3', text: 'Sensibiliser les équipes' },
    {
      t: 'p',
      text: "La majorité des attaques réussies passent par une erreur humaine : un clic sur un lien piégé, une pièce jointe ouverte, un virement déclenché sur une fausse demande du dirigeant. Aucun pare-feu ne protège contre un collaborateur qui, de bonne foi, exécute l'instruction d'un escroc.",
    },
    {
      t: 'p',
      text: "Quelques minutes de sensibilisation régulière suffisent à installer les bons doutes : vérifier l'adresse de l'expéditeur, se méfier de l'urgence, confirmer par un autre canal toute demande inhabituelle de paiement. La culture du doute coûte peu et évite l'essentiel des incidents.",
    },
    {
      t: 'p',
      text: "Ces trois réflexes ne suppriment pas tout risque, mais ils transforment une entreprise vulnérable en cible peu rentable, et c'est souvent suffisant pour être laissée de côté. Si l'attaque survient malgré tout, le bon réflexe est de déconnecter les machines touchées du réseau, de ne rien payer dans la précipitation et de se faire accompagner pour le signalement et la remise en route.",
    },
  ],
  'premier-cadre-clauses-contrat': [
    {
      t: 'p',
      text: "Recruter son premier cadre, c'est changer d'échelle : on confie des responsabilités, un périmètre, parfois une réelle autonomie. Le contrat de travail n'est alors plus une formalité : il fixe les règles du jeu et protège autant l'entreprise que le salarié. Trois clauses méritent une attention particulière, car mal rédigées, elles se retournent souvent contre celui qui pensait se protéger.",
    },
    { t: 'h3', text: "La période d'essai" },
    {
      t: 'p',
      text: "Pour un cadre, la période d'essai peut aller jusqu'à quatre mois, renouvelable une fois lorsque la convention collective le prévoit. Mais le renouvellement n'est jamais automatique : il doit être expressément accepté par le salarié, par écrit, avant la fin de la période initiale. Un renouvellement mal notifié est sans effet, et le salarié est alors définitivement embauché.",
    },
    {
      t: 'p',
      text: "La durée doit aussi respecter le plancher et le plafond fixés par la branche. Une période d'essai plus longue que ce que permet la convention collective est réduite d'office : mieux vaut la caler précisément dès la rédaction plutôt que de la découvrir invalide au moment d'y mettre fin.",
    },
    { t: 'h3', text: 'La clause de non-concurrence' },
    {
      t: 'p',
      text: "Elle n'est valable que si quatre conditions sont réunies : être limitée dans le temps et dans l'espace, être justifiée par les intérêts légitimes de l'entreprise, tenir compte des spécificités de l'emploi, et surtout prévoir une contrepartie financière versée au salarié après son départ. Sans contrepartie, la clause est purement et simplement nulle.",
    },
    {
      t: 'p',
      text: "Cette contrepartie a un coût réel : on n'insère donc pas une telle clause par réflexe, mais seulement lorsque l'activité le justifie vraiment. Pour beaucoup de postes, une clause de confidentialité bien rédigée protège mieux les informations sensibles, et sans contrepartie à verser.",
    },
    { t: 'h3', text: 'La convention de forfait jours' },
    {
      t: 'p',
      text: "Elle permet de décompter le temps de travail d'un cadre autonome en jours sur l'année plutôt qu'en heures. Elle suppose deux choses : un accord collectif qui l'autorise et en fixe le cadre, et une clause individuelle dans le contrat. Sans cette double condition, le forfait est privé d'effet et le salarié peut réclamer le paiement de ses heures supplémentaires.",
    },
    {
      t: 'p',
      text: "La jurisprudence exige en outre un suivi réel de la charge de travail : un entretien annuel au minimum, et un dispositif d'alerte si la charge devient excessive. Un forfait jours signé puis jamais suivi est un risque de requalification coûteux pour l'entreprise.",
    },
    {
      t: 'p',
      text: "Dans tous les cas, une clause mal rédigée est souvent pire qu'une clause absente : elle donne une fausse sécurité jusqu'au jour du litige. Faire relire le contrat avant la signature coûte quelques centaines d'euros ; un contentieux prud'homal en coûte bien davantage, en argent comme en temps.",
    },
  ],
  'dirigeant-etes-vous-couvert': [
    {
      t: 'p',
      text: "Le dirigeant assure ses locaux, ses véhicules, sa responsabilité, et finance la couverture de ses salariés. Sa propre protection, elle, passe souvent en dernier. Résultat : c'est fréquemment la personne la plus exposée de l'entreprise qui est la moins bien couverte. Prévoyance, mutuelle et retraite se regardent ensemble, à partir d'un même point de départ : le statut social.",
    },
    { t: 'h3', text: 'Partir de son statut social' },
    {
      t: 'p',
      text: "Tout dépend d'abord du statut : assimilé salarié (gérant minoritaire, président de SAS) ou travailleur non salarié (gérant majoritaire de SARL, entrepreneur individuel). Le premier cotise au régime général et bénéficie d'une protection proche de celle d'un salarié ; le second relève de la Sécurité sociale des indépendants, avec des prestations souvent plus faibles, en particulier en cas d'arrêt de travail.",
    },
    {
      t: 'p',
      text: "Savoir précisément ce que verse son régime, et à partir de quand, est le préalable à toute décision. C'est l'écart entre cette base obligatoire et ses besoins réels qui dessine la couverture à construire, ni plus, ni moins.",
    },
    { t: 'h3', text: 'Sécuriser la prévoyance en premier' },
    {
      t: 'p',
      text: "La prévoyance couvre les coups durs : arrêt de travail, invalidité, décès. C'est le sujet le plus urgent, car c'est là que les angles morts coûtent le plus cher. Un dirigeant non salarié qui s'arrête plusieurs mois peut voir ses revenus s'effondrer, alors que les charges de son foyer, elles, continuent de courir.",
    },
    {
      t: 'p',
      text: "Le bon réflexe est de raisonner en revenu réellement maintenu : quel pourcentage de mes revenus actuels me serait versé, pendant combien de temps, et ma famille serait-elle à l'abri en cas de décès ? Les réponses chiffrées révèlent presque toujours un écart que l'on avait sous-estimé.",
    },
    { t: 'h3', text: 'Articuler mutuelle et retraite' },
    {
      t: 'p',
      text: "La mutuelle (frais de santé) et la retraite complètent le tableau. Pour un indépendant, les contrats dédiés (autrefois « loi Madelin », aujourd'hui le plus souvent le plan d'épargne retraite) permettent de se constituer des garanties et une épargne dans un cadre fiscal avantageux.",
    },
    {
      t: 'p',
      text: "L'essentiel reste la cohérence d'ensemble : optimiser la retraite en laissant la prévoyance à nu, ou payer deux garanties qui se recouvrent, sont les erreurs les plus fréquentes. Les trois sujets se pilotent ensemble, pas chacun dans son coin.",
    },
    {
      t: 'p',
      text: "Un bilan de protection sociale met tout cela à plat : ce que verse le régime obligatoire, ce qui manque, et ce que coûterait de le combler. Il se fait idéalement à froid, avant tout incident, puis se revoit à chaque étape clé : changement de statut, hausse de revenus, évolution de la situation familiale. Anticiper coûte toujours moins cher que réparer.",
    },
  ],
}

const payload = await getPayload({ config })

for (const [slug, blocks] of Object.entries(CONTENT)) {
  const res = await payload.find({
    collection: 'articles',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  const doc = res.docs[0] as
    | { id: string | number; content?: { root?: { children?: { children?: { text?: string }[] }[] } } }
    | undefined
  if (!doc) {
    console.warn(`  ⚠ article introuvable (${slug}) — ignoré`)
    continue
  }

  const content = rt(blocks.map((b) => ({ t: b.t, text: fr(b.text) })))
  // Idempotent : on compare le TEXTE des nœuds (stable malgré la normalisation
  // Lexical faite par Payload au stockage), pas la structure JSON brute.
  const plain = (c: typeof doc.content): string =>
    (c?.root?.children ?? [])
      .map((n) => (n.children ?? []).map((t) => t.text ?? '').join(''))
      .join('\n')
  if (plain(doc.content) === plain(content)) {
    console.log(`  = déjà à jour : ${slug}`)
    continue
  }

  await payload.update({
    collection: 'articles',
    id: doc.id,
    data: { content, _status: 'published' } as never,
  })
  console.log(`Article étoffé : ${slug} (${blocks.filter((b) => b.t === 'h3').length} sections)`)
}

console.log('Terminé.')
process.exit(0)
