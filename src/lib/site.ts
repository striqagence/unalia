/** Domaine racine du site national (sans protocole). Ex. : unalia.fr — en local : localhost:3000 */
export const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'localhost:3000'
const proto = ROOT_DOMAIN.startsWith('localhost') ? 'http' : 'https'

/** URL du site national */
export const nationalUrl = (path = '/') => `${proto}://${ROOT_DOMAIN}${path}`
/** URL du site d’un groupe : https://erstein.unalia.fr/… */
export const groupUrl = (slug: string, path = '/') => `${proto}://${slug}.${ROOT_DOMAIN}${path}`

/** Sous-domaines réservés, qui ne correspondent jamais à un groupe */
export const RESERVED_SUBDOMAINS = ['www', 'admin', 'api', 'app', 'mail', 'staging']

/**
 * Les sites de groupe (sous-domaines) sont-ils ouverts au public ?
 * Tant que c'est `false` (défaut) : les sous-domaines et les pages `/g/...`
 * sont bloqués, aucun lien vers un site de groupe n'est affiché, et ils
 * n'apparaissent pas dans le sitemap. Pour les activer le jour venu, il
 * suffit de définir `NEXT_PUBLIC_GROUPS_LIVE=true` (aucun changement de code).
 */
export const GROUPS_LIVE = process.env.NEXT_PUBLIC_GROUPS_LIVE === 'true'

export type NavItem = { href: string; label: string }

export const NAV: readonly NavItem[] = [
  { href: '/le-reseau', label: 'Le réseau' },
  { href: '/les-expertises', label: 'Les expertises' },
  { href: '/les-groupes', label: 'Les groupes' },
  { href: '/events', label: 'Events' },
  { href: '/ressources', label: 'Ressources' },
]

/** Chemin de l'action principale pour les dirigeants. */
export const BESOIN_PATH = '/exposer-mon-besoin'
