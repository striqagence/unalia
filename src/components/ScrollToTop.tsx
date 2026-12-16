'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

/**
 * Remet la fenêtre en haut à chaque changement de page (navigation du menu).
 * L’App Router conserve sinon la position de scroll précédente.
 * On respecte les ancres `#…` pour ne pas casser les liens internes.
 */
export function ScrollToTop() {
  const pathname = usePathname()
  useEffect(() => {
    if (window.location.hash) return
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}
