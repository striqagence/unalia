/**
 * Symbole Unalia (le « carré à quatre modules »), défini une seule fois par page
 * et réutilisé en filigrane via <svg class="wm"><use href="#sym"/></svg>.
 */
export function BrandSymbol() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="sym" viewBox="0 0 100 100">
          <path fill="currentColor" d="M9 0H44V44H0V9A9 9 0 0 1 9 0Z" />
          <path fill="currentColor" d="M56 0H91A9 9 0 0 1 100 9V44H56Z" />
          <path fill="currentColor" d="M0 56H44V100H9A9 9 0 0 1 0 91Z" />
          <path fill="currentColor" d="M56 56H100V91A9 9 0 0 1 91 100H56Z" />
          <rect x="28" y="28" width="44" height="44" rx="9" fill="currentColor" />
        </symbol>
      </defs>
    </svg>
  )
}

/** Filigrane décoratif : grand symbole en fond de section. */
export function Watermark({ className = '' }: { className?: string }) {
  return (
    <svg className={`wm ${className}`} aria-hidden="true">
      <use href="#sym" />
    </svg>
  )
}
