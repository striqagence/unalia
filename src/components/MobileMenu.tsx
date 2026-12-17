'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { GroupLink } from './Header'
import type { NavItem } from '@/lib/site'

/** Menu mobile (le burger de la maquette rendu fonctionnel : volet déroulant). */
export function MobileMenu({
  items,
  besoinHref,
  besoinLabel = 'Exposer mon besoin',
  prefix = '',
  groupsSubmenu = [],
}: {
  items: readonly NavItem[]
  besoinHref: string
  besoinLabel?: string
  prefix?: string
  groupsSubmenu?: GroupLink[]
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <button
        className="burger"
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <i />
      </button>
      {open && (
        <div id="mobile-menu" className="mmenu" role="dialog" aria-modal="true" aria-label="Navigation">
          <nav className="mmenu-links">
            {items.map((item) =>
              item.href === '/les-groupes' && groupsSubmenu.length > 0 ? (
                <div key={item.href} className="mmenu-grp">
                  <Link href={prefix + item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                  <div className="mmenu-sub">
                    {groupsSubmenu.map((s) => (
                      <a key={s.href} href={s.href} onClick={() => setOpen(false)}>
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={prefix + item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <Link href={besoinHref} className="btn bp" onClick={() => setOpen(false)}>
            {besoinLabel}
          </Link>
        </div>
      )}
    </>
  )
}
