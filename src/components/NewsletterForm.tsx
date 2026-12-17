'use client'

import { useState } from 'react'

/**
 * Inscription à la lettre mensuelle (pied de page).
 * Enregistre l'email dans les « Demandes reçues » (type contact) ; la
 * notification part ensuite par email via l'adaptateur Resend.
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
        const input = e.currentTarget.elements.namedItem('email') as HTMLInputElement | null
        const email = input?.value?.trim()
        if (email) {
          // Envoi optimiste : l'UI confirme sans attendre la réponse réseau.
          void fetch('/api/submissions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: 'contact',
              subject: 'Inscription à la lettre mensuelle',
              name: email,
              email,
              consent: true,
            }),
          }).catch(() => {})
        }
        setSent(true)
      }}
    >
      <input
        type="email"
        name="email"
        required
        placeholder="votre@email.fr"
        aria-label="Votre e-mail"
      />
      <button className="btn bp" type="submit">
        S’inscrire
      </button>
    </form>
  )
}
