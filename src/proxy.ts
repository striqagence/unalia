import { NextResponse, type NextRequest } from 'next/server'
import { GROUPS_LIVE, nationalUrl, RESERVED_SUBDOMAINS, ROOT_DOMAIN } from './lib/site'

/**
 * Sous-domaines des groupes.
 * erstein.unalia.fr/events  →  réécrit en interne vers  /g/erstein/events
 * En local : erstein.localhost:3000
 */
export function proxy(req: NextRequest) {
  const host = (req.headers.get('host') || '').toLowerCase()
  const { pathname } = req.nextUrl

  // Back-office et API : toujours servis tels quels
  if (pathname.startsWith('/admin') || pathname.startsWith('/api')) return NextResponse.next()

  const root = ROOT_DOMAIN.toLowerCase()
  const sub = host !== root && host.endsWith('.' + root) ? host.slice(0, -(root.length + 1)) : null

  if (sub && !RESERVED_SUBDOMAINS.includes(sub)) {
    // Sites de groupe fermés pour le moment : on renvoie vers l'accueil
    // national (même mécanisme que la redirection www → apex ci-dessous ;
    // en prod le host du sous-domaine diffère du host national, donc pas de
    // boucle — le Location relatif « / » observé en dev est un artefact local,
    // erstein.localhost et localhost y étant vus comme une même origine).
    if (!GROUPS_LIVE) {
      return NextResponse.redirect(nationalUrl('/'), 307)
    }
    const url = req.nextUrl.clone()
    url.pathname = `/g/${sub}${pathname === '/' ? '' : pathname}`
    return NextResponse.rewrite(url)
  }

  // Sur le domaine national, /g/... n'est jamais accessible directement
  // (et tant que les groupes sont fermés, les sous-domaines passent déjà ici).
  if (pathname.startsWith('/g/')) {
    const url = req.nextUrl.clone()
    url.pathname = GROUPS_LIVE ? '/les-groupes' : '/'
    return NextResponse.redirect(url)
  }

  if (sub === 'www') {
    return NextResponse.redirect(nationalUrl(pathname + req.nextUrl.search), 308)
  }
  return NextResponse.next()
}

export const config = {
  // Ignore les fichiers statiques et les assets Next
  matcher: [
    '/((?!_next/|favicon.ico|icon.png|apple-icon.png|brand/|photos/|maquette/|.*\\.(?:svg|png|jpg|jpeg|webp|ico|woff2?|js|css|map)$).*)',
  ],
}
