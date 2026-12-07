import Link from 'next/link'
import { NAV } from '@/lib/site'

type Props = { groupName?: string; nationalHref?: string }

export function Header({ groupName, nationalHref = '' }: Props) {
  return (
    <header className="nav">
      <Link href={nationalHref || '/'} className="logo" aria-label="Unalia, accueil">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/unalia-logo.svg" alt="Unalia, réseau d’experts" width={170} height={52} />
      </Link>
      {groupName && (
        <span className="badge-group">
          <i />
          {groupName}
        </span>
      )}
      <nav className="links" aria-label="Navigation principale">
        {NAV.map((item) => (
          <Link key={item.href} href={nationalHref + item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <Link href={nationalHref + '/exposer-mon-besoin'} className="btn btn-primary">
        Exposer mon besoin
      </Link>
    </header>
  )
}
