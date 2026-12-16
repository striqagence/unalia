'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { NavItem } from '@/lib/site'

/** Menu mobile (le burger de la maquette rendu fonctionnel : volet déroulant). */
export function MobileMenu({
  items,
  besoinHref,
  besoinLabel = 'Exposer mon besoin',
  prefix = '',
}: {
  items: readonly NavItem[]
  besoinHref: string
  besoinLabel?: string
  prefix?: string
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
            {items.map((item) => (
              <Link key={item.href} href={prefix + item.href} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href={besoinHref} className="btn bp" onClick={() => setOpen(false)}>
            {besoinLabel}
          </Link>
        </div>
      )}
    </>
  )
}
