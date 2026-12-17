import Link from 'next/link'
import { MobileMenu } from './MobileMenu'
import { BESOIN_PATH, NAV, besoinLabel } from '@/lib/site'

/** Entrée du sous-menu « Les groupes » : un groupe actif et l'URL de son site. */
export type GroupLink = { label: string; href: string }

type Props = {
  /** Préfixe pour renvoyer vers le national depuis un site de groupe (URL absolue). Vide sur le national. */
  nationalHref?: string
  /** Sur un site de groupe : libellé du badge affiché près du logo (ex. « Erstein »). */
  groupBadge?: string
  /** Groupes actifs listés en sous-menu de « Les groupes » (URL absolues de leurs sites). */
  groupsSubmenu?: GroupLink[]
}

const Caret = () => (
  <svg className="navcar" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M6 9l6 6 6-6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export function Header({ nationalHref = '', groupBadge, groupsSubmenu = [] }: Props) {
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
      {NAV.map((item) =>
        item.href === '/les-groupes' && groupsSubmenu.length > 0 ? (
          <div key={item.href} className="navdd">
            <Link className="l" href={h(item.href)}>
              {item.label}
              <Caret />
            </Link>
            <div className="navsub" role="menu" aria-label="Les groupes">
              {groupsSubmenu.map((s) => (
                <a key={s.href} href={s.href} role="menuitem">
                  {s.label}
                </a>
              ))}
              <Link className="navsub-all" href={h(item.href)} role="menuitem">
                Tous les groupes
              </Link>
            </div>
          </div>
        ) : (
          <Link key={item.href} className="l" href={h(item.href)}>
            {item.label}
          </Link>
        ),
      )}
      <Link className="btn bp" href={besoin}>
        {besoinText}
      </Link>
      <MobileMenu
        items={NAV}
        besoinHref={besoin}
        besoinLabel={besoinText}
        prefix={nationalHref}
        groupsSubmenu={groupsSubmenu}
      />
    </header>
  )
}
