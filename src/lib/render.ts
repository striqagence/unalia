/**
 * Générateurs de HTML pour les régions dynamiques des pages de la maquette.
 * Chaque fonction renvoie une chaîne HTML qui remplace une région
 * `<!--data:nom-->…<!--/data:nom-->` via <MaquetteBody regions={…} />.
 * Le markup reproduit fidèlement celui de la maquette validée.
 */
import { convertLexicalToHTML } from '@payloadcms/richtext-lexical/html'
import type { Article, Event, Expert, Faq, Family, Group, Profession, Setting } from '@/payload-types'
import { groupUrl, ROOT_DOMAIN } from './site'
import { BREAKFAST, bfDateLong, bfDateShort, upcomingBreakfasts } from './breakfast'

/** Échappe le texte destiné à du HTML. */
export const esc = (s: unknown): string =>
  String(s ?? '').replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string,
  )

/** Pictos repris de la maquette (viewBox 0 0 24 24). */
const stroke = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'
export const SVG = {
  camera: `<svg viewBox="0 0 24 24" ${stroke}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" ${stroke}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  cup: `<svg viewBox="0 0 24 24" ${stroke}><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" ${stroke}><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  users: `<svg viewBox="0 0 24 24" ${stroke}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  list: `<svg viewBox="0 0 24 24" ${stroke}><path d="M9 6h12"/><path d="M9 12h12"/><path d="M9 18h12"/><path d="m3 6 .9.9L6 4.8"/><path d="m3 12 .9.9L6 10.8"/><path d="m3 18 .9.9L6 16.8"/></svg>`,
}

/** Libellé court des familles, pour les onglets et puces (taxonomie fixe). */
const FAMILY_SHORT: Record<string, string> = {
  droit: 'Droit',
  chiffres: 'Chiffres',
  protection: 'Patrimoine',
  equipe: 'Équipe',
  developpement: 'Développement',
}

// Un groupe est « actif » (site ouvert, liens affichés) selon son statut CMS.
// Les groupes « en création » n'ont pas de lien vers un site de groupe.
const isActive = (g: Group) => g.status === 'actif'
const groupDomain = (g: Group) => `${g.slug}.${ROOT_DOMAIN}`

function statusLabel(g: Group): string {
  if (isActive(g)) return g.historic ? 'Groupe historique · actif' : 'Groupe actif'
  return 'En création'
}

function oneLine(s: unknown): string {
  return String(s ?? '')
    .replace(/\s*\n\s*/g, ', ')
    .trim()
}

/** Carte principale (groupe mis en avant). */
function mainGroupCard(g: Group): string {
  const address = oneLine((g.place as { address?: string } | undefined)?.address)
  const bullets = [
    address && `<li><span class="ico s">${SVG.pin}</span>${esc(address)}</li>`,
    `<li><span class="ico s">${SVG.cup}</span>Petit-déjeuner tous les 15 jours</li>`,
    `<li><span class="ico s">${SVG.cal}</span>3 à 4 events par an</li>`,
  ]
    .filter(Boolean)
    .join('')
  return (
    `<a class="gcard main" href="${groupUrl(g.slug)}"><div class="ph bat2" style=""><span><span class="ico c">${SVG.camera}</span></span></div>` +
    `<div class="gb"><div class="gt"><span class="pill on">${esc(statusLabel(g))}</span><span class="url">${esc(groupDomain(g))}</span></div>` +
    `<h3>${esc(g.name)}</h3><p>${esc(g.intro)}</p>` +
    `<ul class="gm">${bullets}</ul>` +
    `<span class="btn bp" style="align-self:flex-start">Découvrir le groupe ${SVG.arrow}</span></div></a>`
  )
}

/** Carte réduite (groupe en création, ou groupe actif secondaire). */
function smallGroupCard(g: Group): string {
  if (isActive(g)) {
    return (
      `<div class="gcard"><div class="gb"><div class="gt"><span class="pill on">${esc(statusLabel(g))}</span><span class="url">${esc(groupDomain(g))}</span></div>` +
      `<h3>${esc(g.name)}</h3><p>${esc(g.intro)}</p>` +
      `<a class="btn bp" href="${groupUrl(g.slug)}">Découvrir le groupe ${SVG.arrow}</a></div></div>`
    )
  }
  return (
    `<div class="gcard"><div class="gb"><div class="gt"><span class="pill">En création</span></div>` +
    `<h3>${esc(g.name)}</h3><p>${esc(g.intro)}</p>` +
    `<a class="btn bs" href="/events">Être prévenu ${SVG.arrow}</a></div></div>`
  )
}

const NEXT_CARD =
  `<a class="gcard next" href="/devenir-referent"><svg class="wm " aria-hidden="true"><use href="#sym"/></svg>` +
  `<div class="gb"><div class="gt"><span class="pill dk">Et demain</span></div><h3>Votre ville ?</h3>` +
  `<p>Devenez le référent Unalia de votre territoire et créez votre groupe.</p>` +
  `<span class="btn bd" style="align-self:flex-start">Proposer mon territoire ${SVG.arrow}</span></div></a>`

/**
 * Régions de la page « Les groupes » :
 *  - groups : cartes de la grille `.gl`
 *  - gq     : puces de recherche rapide du hero
 *  - clist  : liste des villes à côté de la carte
 */
export function groupsPageRegions(groups: Group[]): Record<string, string> {
  const featured =
    groups.find((g) => g.historic && isActive(g)) ?? groups.find(isActive) ?? groups[0] ?? null
  const rest = groups.filter((g) => g !== featured)

  const cards =
    (featured ? mainGroupCard(featured) : '') +
    `<div class="gcol">${rest.map(smallGroupCard).join('')}${NEXT_CARD}</div>`

  const gq = groups
    .map((g) =>
      isActive(g)
        ? `<a href="${groupUrl(g.slug)}">${esc(g.city)}</a>`
        : `<a href="#g-list">${esc(g.city)}</a>`,
    )
    .join('')

  const clist = groups
    .map((g) =>
      isActive(g)
        ? `<a class="on" href="${groupUrl(g.slug)}">${esc(g.city)} <small>${esc(statusLabel(g))}</small><span>${esc(groupDomain(g))}</span></a>`
        : `<a href="#">${esc(g.city)} <small>En création</small></a>`,
    )
    .join('')

  return { groups: cards, gq, clist }
}

// Page d'accueil : liste compacte des groupes. Les groupes en création
// renvoient vers la page nationale des groupes (et non vers une ancre).
export function homeRegions(groups: Group[]): Record<string, string> {
  const clist = groups
    .map((g) =>
      isActive(g)
        ? `<a class="on" href="${groupUrl(g.slug)}">${esc(g.city)} <small>${esc(statusLabel(g))}</small><span>${esc(groupDomain(g))}</span></a>`
        : `<a href="/les-groupes">${esc(g.city)} <small>En création</small></a>`,
    )
    .join('')
  return { clist }
}

/* ------------------------------------------------------------------ */
/* Page « Les expertises » : grilles de métiers par famille            */
/* ------------------------------------------------------------------ */

const familySlug = (p: Profession): string | null => {
  const f = p.family as number | Family
  return typeof f === 'object' && f ? f.slug : null
}

/** Carte d'un métier : titre, apport, « Appelez-le si… ». */
function professionCard(p: Profession): string {
  const situations = (p.situations ?? [])
    .map((s) => (s.text ? `<li>${esc(s.text)}</li>` : ''))
    .join('')
  const xw = situations
    ? `<div class="xw"><small>Appelez-le si</small><ul>${situations}</ul></div>`
    : ''
  return `<article class="xc"><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>${xw}</article>`
}

/**
 * Régions `xg-<famille>` : la grille de métiers de chaque famille.
 * L'en-tête de famille, les onglets et les illustrations restent statiques.
 */
export function expertisesRegions(
  families: Family[],
  professions: Profession[],
): Record<string, string> {
  const out: Record<string, string> = {}
  for (const fam of families) {
    const profs = professions.filter((p) => familySlug(p) === fam.slug)
    const articles = profs.map(professionCard).join('')
    out[`xg-${fam.slug}`] = `<div class="xg" style="--n:${profs.length || 1}">${articles}</div>`
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Events : liste, puces de filtre, page de détail                     */
/* ------------------------------------------------------------------ */

const PH_CYCLE = ['bat2', 'cer2', ''] // fonds décoratifs de la maquette (tant qu'aucune photo n'est uploadée)

const asGroup = (g: number | Group | null | undefined): Group | null =>
  g && typeof g === 'object' ? g : null

const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s)

/** « 17 oct. 2024 » */
const frDate = (iso: string) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).format(
    new Date(iso),
  )
/** « Jeudi 17 octobre 2024 » */
const frDateLong = (iso: string) =>
  cap(
    new Intl.DateTimeFormat('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso)),
  )

function contentToHtml(content: Event['content']): string {
  if (!content) return ''
  return convertLexicalToHTML({ data: content as never, disableContainer: true })
}

/** Carte d'un event dans la grille `.vg3`. `upcoming` : event à venir (vs compte rendu passé). */
function eventCard(e: Event, i: number, upcoming = false): string {
  const g = asGroup(e.group)
  const ph = PH_CYCLE[i % PH_CYCLE.length]
  return (
    `<a class="vc" href="/events/${esc(e.slug)}"><div class="ph ${ph}" style=""><span><span class="ico c">${SVG.camera}</span></span></div>` +
    `<div class="vb"><small>${esc(frDate(e.date))}${g ? ` · ${esc(g.city)}` : ''}</small>` +
    `${e.format ? `<span class="tagx">${esc(e.format)}</span>` : ''}` +
    `<b>${esc(e.title)}</b><span>${esc(e.excerpt)}</span>` +
    `<em>${upcoming ? 'Voir l’event →' : 'Voir le compte rendu →'}</em></div></a>`
  )
}

/**
 * Carte « à venir » du petit-déjeuner récurrent d'Erstein, en tête de la grille
 * des events. Elle renvoie vers la page d'inscription plutôt que vers un compte
 * rendu.
 */
function breakfastEventCard(): string {
  const d = upcomingBreakfasts(1)[0]
  return (
    `<a class="vc" href="/petit-dejeuner"><div class="ph bat2" style=""><span><span class="ico c">${SVG.cup}</span></span></div>` +
    `<div class="vb"><small>${esc(bfDateShort(d))} · ${esc(BREAKFAST.city)}</small>` +
    `<span class="tagx">À venir · Petit-déjeuner</span>` +
    `<b>Petit-déjeuner du groupe Erstein</b>` +
    `<span>De ${esc(BREAKFAST.start)} à ${esc(BREAKFAST.end)}, tous les 15 jours. Ouvert aux dirigeants et futurs membres, sur inscription.</span>` +
    `<em>S’inscrire →</em></div></a>`
  )
}

/**
 * Régions de la page Events :
 *  - `eventsup` : les rendez-vous à venir (petit-déjeuner récurrent d'Erstein
 *    en tête, puis les events datés dans le futur, du plus proche au plus loin) ;
 *  - `events`   : les comptes rendus passés, du plus récent au plus ancien ;
 *  - `chipsx`   : le filtre par groupe.
 */
export function eventsPageRegions(events: Event[], groups: Group[]): Record<string, string> {
  const now = Date.now()
  const ts = (e: Event) => new Date(e.date).getTime()
  const upcoming = events.filter((e) => ts(e) >= now).sort((a, b) => ts(a) - ts(b))
  const past = events.filter((e) => ts(e) < now).sort((a, b) => ts(b) - ts(a))
  const eventsup =
    breakfastEventCard() + upcoming.map((e, i) => eventCard(e, i, true)).join('')
  const chips =
    `<button class="cx on">Tous les groupes</button>` +
    groups.map((g) => `<button class="cx">${esc(g.city)}</button>`).join('')
  return { eventsup, events: past.map((e, i) => eventCard(e, i)).join(''), chipsx: chips }
}

/**
 * Carte « prochain petit-déjeuner » injectée sur la page du groupe Erstein
 * (région `nextbreakfast` de la liste des events). Renvoie vers la page
 * d'inscription au petit-déjeuner.
 */
export function nextBreakfastCard(): string {
  const d = upcomingBreakfasts(1)[0]
  return (
    `<a class="evc next" href="/petit-dejeuner"><span class="ico s">${SVG.cup}</span>` +
    `<div><small>Prochain petit-déjeuner · ${esc(BREAKFAST.start)}</small>` +
    `<b>${esc(bfDateLong(d))}</b>` +
    `<span>Puis tous les 15 jours. Dirigeants et futurs membres bienvenus, sur inscription.</span></div>` +
    `<span class="go">→</span></a>`
  )
}

/**
 * Région `bfgroups` de la page « Venir à un petit-déjeuner » : les options du
 * sélecteur de groupe. Les groupes ouverts (actifs) d'abord, puis ceux en
 * création, signalés comme tels.
 */
export function breakfastGroupOptions(groups: Group[]): string {
  const sorted = [...groups].sort(
    (a, b) => Number(isActive(b)) - Number(isActive(a)) || a.city.localeCompare(b.city, 'fr'),
  )
  return (
    `<option value="">— Choisissez un groupe —</option>` +
    sorted
      .map(
        (g) =>
          `<option value="${esc(g.id)}">${esc(g.city)}${isActive(g) ? '' : ' (en création)'}</option>`,
      )
      .join('')
  )
}

/** Page de détail d'un event, générée depuis le CMS (markup de la maquette). */
export function eventDetailHtml(e: Event, related: Event[] = []): string {
  const g = asGroup(e.group)
  const groupTag = g
    ? isActive(g)
      ? `Unalia <a href="${groupUrl(g.slug)}">${esc(g.city)}</a> · `
      : `Unalia ${esc(g.city)} · `
    : ''
  const d = new Date(e.date)
  const day = new Intl.DateTimeFormat('fr-FR', { day: 'numeric' }).format(d)
  const monthYear = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' }).format(d)
  const titleDot = /[.?!]$/.test(e.title) ? e.title : `${e.title}.`

  let body = contentToHtml(e.content)
  if (body) body = body.replace('<p>', '<p class="chap">')
  else body = `<p class="note">Compte rendu à venir.</p>`

  const rows =
    `<div class="fi"><span class="ico s">${SVG.cal}</span><div><small>Date</small><b>${esc(frDateLong(e.date))}</b></div></div>` +
    (e.place
      ? `<div class="fi"><span class="ico s">${SVG.pin}</span><div><small>Lieu</small><b>${esc(e.place)}</b></div></div>`
      : '') +
    (e.format
      ? `<div class="fi"><span class="ico s">${SVG.cal}</span><div><small>Format</small><b>${esc(e.format)}</b></div></div>`
      : '')

  return (
    `<section class="fhero"><div class="ph bat2 fph" style=""><span><span class="ico c">${SVG.camera}</span></span></div>` +
    `<div class="fo"><svg class="wm " aria-hidden="true"><use href="#sym"/></svg>` +
    `<div class="crumb"><a href="/events">Events</a><span>/</span><b>${esc(e.format ?? 'Event')}</b></div>` +
    `<div class="ey">${groupTag}${esc(e.format ?? '')}</div><h1>${esc(titleDot)}</h1></div></section>` +
    `<section class="pad sec fbody" style="border-bottom:0"><div class="fg"><article class="fa">${body}</article>` +
    `<aside class="fs"><div class="fcard"><div class="fd"><b>${esc(day)}</b><span>${esc(monthYear)}</span></div>${rows}</div>` +
    (g && isActive(g)
      ? `<div class="fcard soft"><b>Le groupe organisateur</b><span>Unalia ${esc(g.city)} · experts et référents du territoire.</span>` +
        `<a class="btn bs" href="${groupUrl(g.slug)}" style="width:100%">Découvrir le groupe ${SVG.arrow}</a></div>`
      : '') +
    `<div class="fcard soft"><b>Le prochain event</b><span>Recevez l’invitation dès son ouverture.</span>` +
    `<a class="btn bs" href="/events" style="width:100%">Être prévenu ${SVG.arrow}</a></div></aside></div></section>` +
    discoverSection(related)
  )
}

/**
 * Bloc « À découvrir » en bas d'une fiche event : quelques autres rendez-vous
 * (grille `.vg3` de la maquette) et des liens vers les ressources et les
 * expertises, pour renforcer le maillage interne.
 */
function discoverSection(related: Event[]): string {
  if (!related.length) return ''
  const cards = related
    .slice(0, 3)
    .map((e, i) => eventCard(e, i))
    .join('')
  return (
    `<section class="pad sec" style="border-bottom:0">` +
    `<div class="head"><div><div class="ey">À découvrir</div><h2>D’autres rendez-vous</h2></div>` +
    `<a class="btn bs" href="/events">Tous les events ${SVG.arrow}</a></div>` +
    `<div class="vg3">${cards}</div>` +
    `<p class="note" style="margin-top:28px">Pour aller plus loin : ` +
    `<a href="/ressources">les ressources</a> · <a href="/les-expertises">les expertises</a>.</p>` +
    `</section>`
  )
}

/* ------------------------------------------------------------------ */
/* Ressources (articles) : liste, puces de thème, fiche article        */
/* ------------------------------------------------------------------ */

const THEMES = ['Transmettre', 'Financer', 'Recruter', 'Protéger', 'Développer']

const asExpert = (e: number | Expert | null | undefined): Expert | null =>
  e && typeof e === 'object' ? e : null
const asProfession = (p: number | Profession | null | undefined): Profession | null =>
  p && typeof p === 'object' ? p : null
const asFamily = (f: number | Family | null | undefined): Family | null =>
  f && typeof f === 'object' ? f : null

/** « Nom · Métier · Unalia Ville » d'un auteur (la ville renvoie au site du groupe). */
function authorLine(author: Expert | null, withGroup = false): string {
  if (!author) return ''
  const prof = asProfession(author.profession)
  const group = withGroup ? asGroup(author.group) : null
  const parts: string[] = []
  if (prof?.name) parts.push(esc(prof.name))
  if (group) {
    const label = `Unalia ${esc(group.city)}`
    parts.push(isActive(group) ? `<a href="${groupUrl(group.slug)}">${label}</a>` : label)
  }
  const tail = parts.join(', ')
  // Le nom renvoie à la fiche de l'expert (hors cartes, qui sont déjà un lien).
  const name =
    group && isActive(group) && author.slug
      ? `<a href="${groupUrl(group.slug, `/experts/${author.slug}`)}"><strong>${esc(author.name)}</strong></a>`
      : `<strong>${esc(author.name)}</strong>`
  return `${name}${tail ? ` · ${tail}` : ''}`
}

/** Couvertures d'articles : fichiers statiques servis depuis /public/articles. */
const ARTICLE_COVERS: Record<string, string> = {
  'tresorerie-trois-leviers-avant-le-credit': '/articles/tresorerie.webp',
  'visibilite-trois-fondations-avant-la-publicite': '/articles/visibilite.webp',
  'reussir-integration-nouveau-collaborateur': '/articles/integration.webp',
  'cyberattaque-trois-reflexes': '/articles/cyberattaque.webp',
  'premier-cadre-clauses-contrat': '/articles/contrat.webp',
  'dirigeant-etes-vous-couvert': '/articles/protection-sociale.webp',
}

/** URL de couverture : média CMS s'il est défini, sinon fichier statique par slug. */
function articleCoverSrc(a: Article): string {
  const media = a.cover && typeof a.cover === 'object' ? a.cover.url : null
  return media || ARTICLE_COVERS[a.slug] || ''
}

/** Petit avatar d'auteur (photo réelle) ou pastille par défaut. */
function authorAvatar(author: Expert | null): string {
  if (!author) return '<i></i>'
  const media = author.photo && typeof author.photo === 'object' ? author.photo.url : null
  const src = media || author.photoUrl || ''
  return src && /^(https?:)?\/\//.test(src)
    ? `<img class="auimg" src="${esc(src)}" alt="" loading="lazy">`
    : '<i></i>'
}

function articleCard(a: Article, i: number, big = false): string {
  const author = asExpert(a.author)
  const ph = i % 2 ? 'cer2' : ''
  const meta =
    `<div class="am"><span class="tagx">${esc(a.theme)}</span>` +
    `${a.readingTime ? `<span>${esc(a.readingTime)} min de lecture</span>` : ''}</div>`
  const au = author ? `<div class="au">${authorAvatar(author)}<span>${authorLine(author)}</span></div>` : ''
  const src = articleCoverSrc(a)
  const pic = src
    ? `<div class="ph acov"><img class="acimg" src="${esc(src)}" alt="${esc(a.title)}" loading="lazy"></div>`
    : `<div class="ph ${ph}" style=""><span><span class="ico c">${SVG.camera}</span></span></div>`
  return (
    `<a class="ac${big ? ' big' : ''}" href="/ressources/${esc(a.slug)}">${pic}` +
    `<div class="ab">${meta}<b>${esc(a.title)}</b>${au}</div></a>`
  )
}

/** Régions de la page Ressources : puces `chipsx`, `afeat`, `ag3`. */
export function ressourcesPageRegions(articles: Article[]): Record<string, string> {
  // N'afficher que les thèmes représentés par au moins un article (ordre fixe).
  const present = new Set<string>(articles.map((a) => a.theme))
  const chips =
    `<button class="cx on">Tous</button>` +
    THEMES.filter((t) => present.has(t))
      .map((t) => `<button class="cx">${esc(t)}</button>`)
      .join('')
  const feat = articles.slice(0, 3)
  const rest = articles.slice(3)
  const afeat =
    (feat[0] ? articleCard(feat[0], 0, true) : '') +
    `<div class="acol">${feat.slice(1).map((a, i) => articleCard(a, i + 1)).join('')}</div>`
  const ag3 = rest.map((a, i) => articleCard(a, i)).join('')
  return { chipsx: chips, afeat, ag3 }
}

/** Fiche article : hero, sommaire généré, contenu, « à lire aussi ». */
export function articleDetailHtml(a: Article, related: Article[]): string {
  const author = asExpert(a.author)
  // contenu + sommaire (les h3 du contenu deviennent des h2 avec ancre)
  const toc: { id: string; txt: string }[] = []
  let body = contentToHtml(a.content).replace(/<h3>(.*?)<\/h3>/g, (_m, txt) => {
    const id = `s${toc.length + 1}`
    toc.push({ id, txt })
    return `<h2 id="${id}">${txt}</h2>`
  })
  body = body ? body.replace('<p>', '<p class="chap">') : '<p class="note">Article à venir.</p>'

  // L'essentiel (points clés) — en tête d'article, repris par les moteurs et les IA.
  const points = (a.keyPoints ?? []).map((k) => k.point).filter(Boolean)
  const essentiel = points.length
    ? `<aside class="aess"><div class="aess-h">${SVG.list}<b>L’essentiel de cet article</b></div>` +
      `<ul>${points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></aside>`
    : ''

  // FAQ — en bas d'article, également exposée en FAQPage (données structurées).
  const faqItems = (a.faq ?? []).filter((f) => f.question && f.answer)
  const faqBlock = faqItems.length
    ? `<section class="afaq" id="faq"><h2>Questions fréquentes</h2>` +
      `<div class="acc">${faqAccordion(faqItems)}</div></section>`
    : ''

  const tocHtml = toc.length
    ? `<aside class="toc"><small>Sommaire</small>${toc.map((t) => `<a href="#${t.id}">${t.txt}</a>`).join('')}` +
      `${faqItems.length ? `<a href="#faq">Questions fréquentes</a>` : ''}</aside>`
    : ''

  const relatedProfs = (a.relatedProfessions ?? [])
    .map((p) => asProfession(p as number | Profession)?.name)
    .filter(Boolean)
    .join(', ')
  const actaText = relatedProfs || 'Plusieurs métiers du groupe peuvent intervenir sur ce sujet.'

  const acta =
    `<div class="acta"><span class="ico ">${SVG.users}</span><div><b>Les experts associés à ce sujet</b>` +
    `<span>${esc(actaText)} · <a href="/les-expertises">Voir les expertises</a></span></div>` +
    `<a class="btn bp" href="/exposer-mon-besoin" style="">Exposer mon besoin ${SVG.arrow}</a></div>`

  const alire = related
    .slice(0, 3)
    .map((r, i) => articleCard(r, i))
    .join('')

  return (
    `<section class="ahero"><svg class="wm " aria-hidden="true"><use href="#sym"/></svg>` +
    `<div class="crumb"><a href="/ressources">Ressources</a><span>/</span><b>${esc(a.theme)}</b></div>` +
    `<div class="am"><span class="tagx">${esc(a.theme)}</span>${a.readingTime ? `<span>${esc(a.readingTime)} min de lecture</span>` : ''}</div>` +
    `<h1>${esc(a.title)}</h1>` +
    `<div class="au big">${authorAvatar(author)}<span>${authorLine(author, true)}</span></div></section>` +
    `<section class="pad sec" style="border-bottom:0"><div class="${toc.length ? 'art' : 'art nts'}">${tocHtml}` +
    `<article class="ab2">${essentiel}${body}${faqBlock}${acta}</article></div>` +
    (alire
      ? `<div class="head" style="margin-top:72px"><div><div class="ey">À lire aussi</div><h2>Sur le même sujet</h2></div></div><div class="ag3">${alire}</div>`
      : '') +
    `</section>`
  )
}

/* ------------------------------------------------------------------ */
/* Site d'un groupe : grille d'experts par métier                      */
/* ------------------------------------------------------------------ */

/** Carte d'un expert dans la grille `.mg` du site de groupe. */
function expertCard(e: Expert): string {
  const prof = asProfession(e.profession)
  const fam = prof ? asFamily(prof.family) : null
  const short = fam ? (FAMILY_SHORT[fam.slug] ?? fam.name) : ''
  const job = e.role || prof?.name || ''
  const media = e.photo && typeof e.photo === 'object' ? e.photo.url : null
  const src = media || e.photoUrl || ''
  const photo =
    src && /^(https?:)?\/\//.test(src)
      ? `<div class="ph mph"><img class="mcimg" src="${esc(src)}" alt="" loading="lazy"></div>`
      : `<div class="ph mph"></div>`
  // La fiche expert vit sur le sous-domaine du groupe (lien absolu, non réécrit
  // vers le national par MaquetteBody).
  const g = asGroup(e.group)
  const href = g ? groupUrl(g.slug, `/experts/${e.slug}`) : '#'
  return (
    `<a class="mc" href="${esc(href)}">${photo}` +
    `<div class="mb"><small>${esc(short)}</small><b>${esc(e.name)}</b><span>${esc(job)}</span></div>` +
    `<span class="go">${SVG.arrow}</span></a>`
  )
}

/**
 * Régions du site d'un groupe :
 *  - experts : grille des membres (triés par ordre de métier)
 *  - echips  : puces de filtre par famille
 */
export function groupExpertsRegions(experts: Expert[], families: Family[]): Record<string, string> {
  const sorted = [...experts].sort((a, b) => {
    const pa = asProfession(a.profession)?.order ?? 0
    const pb = asProfession(b.profession)?.order ?? 0
    return pa - pb
  })
  const grid = sorted.map(expertCard).join('')
  const chips =
    `<button class="cx on">Tous</button>` +
    families
      .map((f) => `<button class="cx">${esc(FAMILY_SHORT[f.slug] ?? f.name)}</button>`)
      .join('')
  return { experts: grid, echips: chips }
}

/** Pictos de contact pour la fiche expert. */
const CONTACT_SVG = {
  mail: `<svg viewBox="0 0 24 24" ${stroke}><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 6 10-6"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" ${stroke}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" ${stroke}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" ${stroke}><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/></svg>`,
  building: `<svg viewBox="0 0 24 24" ${stroke}><path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16"/><path d="M19 21v-9a2 2 0 0 0-2-2h-1"/><path d="M9 7h2"/><path d="M9 11h2"/><path d="M9 15h2"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" ${stroke}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
}

/** Rend les domaines d'expertise (une ligne par domaine ; « Label : détail » met le label en gras). */
function expertiseList(raw: string | null | undefined): string {
  const items = (raw ?? '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
  if (!items.length) return ''
  const lis = items
    .map((it) => {
      const m = it.match(/^([^:]{2,40})\s:\s(.+)$/)
      return m
        ? `<li><b>${esc(m[1].trim())}</b>${esc(' : ' + m[2].trim())}</li>`
        : `<li>${esc(it)}</li>`
    })
    .join('')
  return `<div class="xdoms"><h3>Domaines d’expertise</h3><ul class="xtags">${lis}</ul></div>`
}

const normUrl = (u: string): string => (/^https?:\/\//.test(u) ? u : `https://${u}`)
const normLinkedin = (u: string): string =>
  /^https?:\/\//.test(u) ? u : /^(www\.)?linkedin\.com/.test(u) ? `https://${u}` : `https://www.linkedin.com/in/${u.replace(/^\/+/, '')}`

/** Fiche d'un expert, générée depuis le CMS (bio + contact), gabarit de la maquette. */
export function expertDetailHtml(e: Expert): string {
  const prof = asProfession(e.profession)
  const fam = prof ? asFamily(prof.family) : null
  const short = fam ? (FAMILY_SHORT[fam.slug] ?? fam.name) : ''
  const g = asGroup(e.group)
  const job = e.role || prof?.name || ''
  const media = e.photo && typeof e.photo === 'object' ? e.photo.url : null
  const src = media || e.photoUrl || ''
  const hasPhoto = src && /^(https?:)?\/\//.test(src)
  const portrait = hasPhoto
    ? `<div class="xportrait"><img src="${esc(src)}" alt="${esc(e.name)}" loading="lazy"></div>`
    : `<div class="xportrait xempty"><span class="ico c">${SVG.users}</span></div>`

  const c = e.contact ?? {}
  const rows: string[] = []
  if (c.email)
    rows.push(
      `<a class="fi" href="mailto:${esc(c.email)}"><span class="ico s">${CONTACT_SVG.mail}</span><div><small>Email</small><b>${esc(c.email)}</b></div></a>`,
    )
  if (c.phone)
    rows.push(
      `<a class="fi" href="tel:${esc(c.phone.replace(/\s+/g, ''))}"><span class="ico s">${CONTACT_SVG.phone}</span><div><small>Téléphone</small><b>${esc(c.phone)}</b></div></a>`,
    )
  if (c.linkedin)
    rows.push(
      `<a class="fi" href="${esc(normLinkedin(c.linkedin))}" target="_blank" rel="nofollow noopener noreferrer"><span class="ico s">${CONTACT_SVG.linkedin}</span><div><small>LinkedIn</small><b>Voir le profil</b></div></a>`,
    )
  if (c.website)
    rows.push(
      `<a class="fi" href="${esc(normUrl(c.website))}" target="_blank" rel="nofollow noopener noreferrer"><span class="ico s">${CONTACT_SVG.globe}</span><div><small>Site web</small><b>${esc(c.website.replace(/^https?:\/\//, ''))}</b></div></a>`,
    )

  const groupCrumb = g
    ? isActive(g)
      ? `<a href="${groupUrl(g.slug)}">Unalia ${esc(g.city)}</a><span>/</span>`
      : `<b>Unalia ${esc(g.city)}</b><span>/</span>`
    : ''

  let bio = contentToHtml(e.bio as Event['content'])
  if (bio) bio = bio.replace('<p>', '<p class="chap">')
  else bio = `<p class="note">Présentation à venir.</p>`

  // Carte « En bref » : structure + années d'expérience.
  const briefRows: string[] = []
  if (e.company)
    briefRows.push(
      `<div class="fi"><span class="ico s">${CONTACT_SVG.building}</span><div><small>Structure</small><b>${esc(e.company)}</b></div></div>`,
    )
  if (e.experience) {
    const expRaw = e.experience.trim()
    const exp = /^\+?\d+$/.test(expRaw) ? `${expRaw} ans` : expRaw
    const val = exp.length > 16 ? `<span>${esc(exp)}</span>` : `<b>${esc(exp)}</b>`
    briefRows.push(
      `<div class="fi"><span class="ico s">${CONTACT_SVG.clock}</span><div><small>Expérience</small>${val}</div></div>`,
    )
  }

  return (
    `<section class="xhero">` +
    `<div class="xinfo"><svg class="wm " aria-hidden="true"><use href="#sym"/></svg>` +
    `<div class="crumb"><a href="/les-groupes">Les groupes</a><span>/</span>${groupCrumb}<b>${esc(e.name)}</b></div>` +
    `<div class="xmeta"><div class="ey">${esc(short)}${prof?.name ? ` · ${esc(prof.name)}` : ''}</div>` +
    `<h1>${esc(e.name)}</h1>${job ? `<p class="xrole">${esc(job)}</p>` : ''}</div></div>` +
    portrait +
    `</section>` +
    `<section class="pad sec fbody" style="border-bottom:0"><div class="fg"><article class="fa">${bio}${expertiseList(e.expertise)}</article>` +
    `<aside class="fs">` +
    (briefRows.length ? `<div class="fcard"><b>En bref</b>${briefRows.join('')}</div>` : '') +
    (rows.length
      ? `<div class="fcard"><b>Contacter ${esc(e.name.split(' ')[0])}</b>${rows.join('')}</div>`
      : '') +
    (g
      ? `<div class="fcard soft"><b>Son groupe</b><span>Unalia ${esc(g.city)} · experts et référents du territoire.</span>` +
        (isActive(g)
          ? `<a class="btn bs" href="${groupUrl(g.slug)}" style="width:100%">Découvrir le groupe ${SVG.arrow}</a>`
          : '') +
        `</div>`
      : '') +
    `<div class="fcard soft"><b>Un besoin pour votre entreprise ?</b><span>Exposez-le : le référent vous oriente vers le bon expert.</span>` +
    `<a class="btn bp" href="/exposer-mon-besoin" style="width:100%">Exposer mon besoin ${SVG.arrow}</a></div>` +
    `</aside></div></section>`
  )
}

/* ------------------------------------------------------------------ */
/* Le réseau : équipe nationale (Settings)                             */
/* ------------------------------------------------------------------ */

/** « Téléphone · Email » depuis le contact national (placeholders si vide). */
export function contactLine(contact: Setting['contact']): string {
  const phone = contact?.phone ? esc(contact.phone) : '[Téléphone]'
  const email = contact?.email
    ? `<a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>`
    : '[Email]'
  return `${phone} · ${email}`
}

/** Normalise un nom pour comparaison (sans accents, casse ni espaces superflus). */
const normName = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()

const expertPhotoSrc = (e: Expert): string => {
  const media = e.photo && typeof e.photo === 'object' ? e.photo.url : null
  return media || e.photoUrl || ''
}

/**
 * Cartes de l'équipe nationale (région `team` de la page Le réseau).
 * La photo d'un membre est reprise de sa fiche expert (rapprochée par le nom)
 * si elle existe, sinon le visuel « Photo à venir » de la maquette.
 */
export function nationalTeamRegion(team: Setting['nationalTeam'], experts: Expert[] = []): string {
  const byName = new Map(experts.map((e) => [normName(e.name), e]))
  return (team ?? [])
    .map((m) => {
      const media = m.photo && typeof m.photo === 'object' ? m.photo.url : null
      const src = media || (m.name ? (byName.get(normName(m.name))?.photoUrl ?? '') : '')
      const pph =
        src && /^(https?:)?\/\//.test(src)
          ? `<div class="pph"><img src="${esc(src)}" alt="${esc(m.name)}" loading="lazy"></div>`
          : `<div class="pph"><span>Photo à venir</span></div>`
      return (
        `<article class="pc2">${pph}` +
        `<div class="pcb"><small>${esc(m.role)}</small><b>${esc(m.name)}</b>` +
        `<span>${esc(m.description)}</span></div></article>`
      )
    })
    .join('')
}

/**
 * Région `anim` d'un site de groupe : les cartes référent·e et co-référent·e,
 * avec leur photo. Vide si le groupe n'a pas d'animation renseignée (la
 * maquette garde alors ses cartes d'exemple).
 */
export function groupAnimationRegion(group: Group): string {
  const card = (e: Expert | null, role: string): string => {
    if (!e) return ''
    const src = expertPhotoSrc(e)
    const ph =
      src && /^(https?:)?\/\//.test(src)
        ? `<div class="ph pp"><img src="${esc(src)}" alt="${esc(e.name)}" loading="lazy"></div>`
        : `<div class="ph pp"></div>`
    return `<div class="per">${ph}<div><small>${esc(role)}</small><b>${esc(e.name)}</b></div></div>`
  }
  const ref = asExpert(group.team?.referent)
  const co = asExpert(group.team?.coReferent)
  return card(ref, 'Référente du groupe') + card(co, 'Co-référente')
}

/* ------------------------------------------------------------------ */
/* FAQ : accordéon `.acc` par page                                     */
/* ------------------------------------------------------------------ */

/** Items d'accordéon FAQ (`.qa`), le premier ouvert comme dans la maquette. */
function faqAccordion(items: { question?: string | null; answer?: string | null }[]): string {
  return items
    .map((f, i) => {
      const open = i === 0
      const n = String(i + 1).padStart(2, '0')
      const paras = String(f.answer ?? '')
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${esc(p)}</p>`)
        .join('')
      return (
        `<div class="qa${open ? ' is-open' : ''}"><button class="qh" aria-expanded="${open}">` +
        `<span class="qn">${n}</span><span class="qt">${esc(f.question)}</span>` +
        `<span class="pm" aria-hidden="true"></span></button>` +
        `<div class="qb"><div>${paras}</div></div></div>`
      )
    })
    .join('')
}

/** Items d'accordéon FAQ (région `faq`), le premier ouvert comme dans la maquette. */
export function faqRegion(faqs: Faq[]): string {
  return faqAccordion(faqs)
}
