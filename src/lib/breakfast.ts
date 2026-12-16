/**
 * Petit-déjeuner récurrent du groupe Erstein.
 *
 * Plutôt que de créer une ligne « event » par séance (le rendez-vous se répète
 * indéfiniment toutes les deux semaines), les prochaines dates sont calculées à
 * partir d'une règle : un point d'ancrage et une période. L'affichage reste donc
 * toujours à jour, sans intervention ni données à maintenir.
 *
 * Point d'ancrage : mardi 12 janvier 2027, 7 h 30 (heure de Paris).
 * Récurrence : toutes les deux semaines (14 jours).
 *
 * Le calcul se fait en dates civiles (minuit UTC) : on ne manipule que le
 * quantième, jamais une heure précise, ce qui évite tout décalage de fuseau ou
 * d'heure d'été. L'heure (7 h 30 – 9 h 00) est un libellé fixe.
 */

export const BREAKFAST = {
  group: 'erstein',
  city: 'Erstein',
  /** Date civile de la première séance de la série (12 janvier 2027). */
  anchor: Date.UTC(2027, 0, 12),
  periodDays: 14,
  start: '7 h 30',
  end: '9 h 00',
  place: 'La Maison du Conseil & du Patrimoine, Erstein',
  address: '6 rue du Printemps, 67150 Erstein',
} as const

const DAY = 86_400_000

/**
 * Les `count` prochaines séances (aujourd'hui inclus), en dates civiles
 * (objets Date calés sur minuit UTC — à formater avec `timeZone: 'UTC'`).
 */
export function upcomingBreakfasts(count = 6, from: Date = new Date()): Date[] {
  const today = Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate())
  let t = BREAKFAST.anchor
  if (t < today) {
    const steps = Math.ceil((today - t) / (BREAKFAST.periodDays * DAY))
    t += steps * BREAKFAST.periodDays * DAY
  }
  const out: Date[] = []
  for (let i = 0; i < count; i++) {
    out.push(new Date(t))
    t += BREAKFAST.periodDays * DAY
  }
  return out
}

/** La toute prochaine séance (aujourd'hui inclus). */
export const nextBreakfast = (from?: Date): Date => upcomingBreakfasts(1, from)[0]

const cap = (s: string) => (s ? s[0].toUpperCase() + s.slice(1) : s)

/** « Mardi 12 janvier 2027 ». */
export const bfDateLong = (d: Date): string =>
  cap(
    new Intl.DateTimeFormat('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(d),
  )

/** « 12 janv. 2027 ». */
export const bfDateShort = (d: Date): string =>
  new Intl.DateTimeFormat('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d)
