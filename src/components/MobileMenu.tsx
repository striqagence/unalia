'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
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

  // Fermeture à la touche Échap.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  // Le volet est rendu via un portail sur <body>, hors de l'en-tête sticky :
  // sinon, sur Safari iOS, un `position:fixed` imbriqué dans un `position:sticky`
  // ne couvre pas l'écran et le menu semble ne pas s'ouvrir.
  const panel = (
    <div id="mobile-menu" className="mmenu" role="dialog" aria-modal="true" aria-label="Navigation">
      <button className="mmenu-close" type="button" aria-label="Fermer le menu" onClick={close}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </button>
      <nav className="mmenu-links">
        {items.map((item) =>
          item.href === '/les-groupes' && groupsSubmenu.length > 0 ? (
            <div key={item.href} className="mmenu-grp">
              <Link href={prefix + item.href} onClick={close}>
                {item.label}
              </Link>
              <div className="mmenu-sub">
                {groupsSubmenu.map((s) => (
                  <a key={s.href} href={s.href} onClick={close}>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <Link key={item.href} href={prefix + item.href} onClick={close}>
              {item.label}
            </Link>
          ),
        )}
      </nav>
      <Link href={besoinHref} className="btn bp" onClick={close}>
        {besoinLabel}
      </Link>
    </div>
  )

  return (
    <>
      <button
        className={open ? 'burger open' : 'burger'}
        type="button"
        aria-label={open ? 'Fermer le menu' : 'Menu'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <i />
      </button>
      {open && createPortal(panel, document.body)}
    </>
  )
}
