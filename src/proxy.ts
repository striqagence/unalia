import { NextResponse, type NextRequest } from 'next/server'
import { nationalUrl, RESERVED_SUBDOMAINS, ROOT_DOMAIN } from './lib/site'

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
    // Sous-domaine de groupe : réécriture interne vers /g/<slug>. Les groupes
    // qui ne sont pas encore ouverts au public sont filtrés par la page elle-même
    // (redirection vers le site national selon le statut du groupe).
    const url = req.nextUrl.clone()
    url.pathname = `/g/${sub}${pathname === '/' ? '' : pathname}`
    return NextResponse.rewrite(url)
  }

  // Sur le domaine national, /g/... n'est pas accessible directement
  if (pathname.startsWith('/g/')) {
    const url = req.nextUrl.clone()
    url.pathname = '/les-groupes'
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
