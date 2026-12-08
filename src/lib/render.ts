/**
 * Générateurs de HTML pour les régions dynamiques des pages de la maquette.
 * Chaque fonction renvoie une chaîne HTML qui remplace une région
 * `<!--data:nom-->…<!--/data:nom-->` via <MaquetteBody regions={…} />.
 * Le markup reproduit fidèlement celui de la maquette validée.
 */
import { convertLexicalToHTML } from '@payloadcms/richtext-lexical/html'
import type { Event, Family, Group, Profession } from '@/payload-types'
import { groupUrl, ROOT_DOMAIN } from './site'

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
}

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

/** Carte d'un event dans la grille `.vg3`. */
function eventCard(e: Event, i: number): string {
  const g = asGroup(e.group)
  const ph = PH_CYCLE[i % PH_CYCLE.length]
  return (
    `<a class="vc" href="/events/${esc(e.slug)}"><div class="ph ${ph}" style=""><span><span class="ico c">${SVG.camera}</span></span></div>` +
    `<div class="vb"><small>${esc(frDate(e.date))}${g ? ` · ${esc(g.city)}` : ''}</small>` +
    `${e.format ? `<span class="tagx">${esc(e.format)}</span>` : ''}` +
    `<b>${esc(e.title)}</b><span>${esc(e.excerpt)}</span><em>Voir le compte rendu →</em></div></a>`
  )
}

/** Régions de la page Events : grille `events` et puces `chipsx`. */
export function eventsPageRegions(events: Event[], groups: Group[]): Record<string, string> {
  const cards = events.map(eventCard).join('')
  const chips =
    `<button class="cx on">Tous les groupes</button>` +
    groups.map((g) => `<button class="cx">${esc(g.city)}</button>`).join('')
  return { events: cards, chipsx: chips }
}

/** Page de détail d'un event, générée depuis le CMS (markup de la maquette). */
export function eventDetailHtml(e: Event): string {
  const g = asGroup(e.group)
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
    `<div class="ey">${g ? `Unalia ${esc(g.city)} · ` : ''}${esc(e.format ?? '')}</div><h1>${esc(titleDot)}</h1></div></section>` +
    `<section class="pad sec fbody" style="border-bottom:0"><div class="fg"><article class="fa">${body}</article>` +
    `<aside class="fs"><div class="fcard"><div class="fd"><b>${esc(day)}</b><span>${esc(monthYear)}</span></div>${rows}</div>` +
    `<div class="fcard soft"><b>Le prochain event</b><span>Recevez l’invitation dès son ouverture.</span>` +
    `<a class="btn bs" href="/events" style="width:100%">Être prévenu ${SVG.arrow}</a></div></aside></div></section>`
  )
}
