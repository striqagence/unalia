'use client'

import { useState } from 'react'

/**
 * Inscription à la lettre mensuelle (pied de page).
 * Présentation fidèle à la maquette ; l'envoi réel sera branché sur les
 * Demandes reçues (collection Submissions) lors du passage sur les formulaires.
 */
export function NewsletterForm() {
  const [sent, setSent] = useState(false)
  if (sent) {
    return (
      <p className="nl-ok" role="status">
        Merci ! Vous recevrez la prochaine lettre.
      </p>
    )
  }
  return (
    <form
      className="nl"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <input type="email" required placeholder="votre@email.fr" aria-label="Votre e-mail" />
      <button className="btn bp" type="submit">
        S’inscrire
      </button>
    </form>
  )
}
