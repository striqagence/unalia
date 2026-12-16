import Link from 'next/link'
import { MobileMenu } from './MobileMenu'
import { BESOIN_PATH, NAV, besoinLabel } from '@/lib/site'

type Props = {
  /** Préfixe pour renvoyer vers le national depuis un site de groupe (URL absolue). Vide sur le national. */
  nationalHref?: string
  /** Sur un site de groupe : libellé du badge affiché près du logo (ex. « Erstein »). */
  groupBadge?: string
}

export function Header({ nationalHref = '', groupBadge }: Props) {
  const h = (p: string) => nationalHref + p
  const besoin = h(BESOIN_PATH)
  const besoinText = besoinLabel()
  return (
    <header className="nav">
      <Link
        href={h('/')}
        className="logo"
        aria-label="Unalia, accueil"
        style={{ marginRight: groupBadge ? 0 : 'auto', display: 'block' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="lg" src="/brand/unalia-logo.svg" alt="Unalia, réseau d’experts" />
      </Link>
      {groupBadge && (
        <span className="gbadge">
          <i />
          {groupBadge}
        </span>
      )}
      {NAV.map((item) => (
        <Link key={item.href} className="l" href={h(item.href)}>
          {item.label}
        </Link>
      ))}
      <Link className="btn bp" href={besoin}>
        {besoinText}
      </Link>
      <MobileMenu items={NAV} besoinHref={besoin} besoinLabel={besoinText} prefix={nationalHref} />
    </header>
  )
}
