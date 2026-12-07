import type { Access, FieldAccess, Where } from 'payload'

export type Role = 'admin' | 'coordination' | 'referent'

type UserLike =
  | { role?: Role | null; group?: number | string | { id: number | string } | null }
  | null
  | undefined

const groupId = (user: UserLike) =>
  user?.group && typeof user.group === 'object' ? user.group.id : (user?.group ?? null)

/** Administrateur ou coordination nationale */
export const isNational = (user: UserLike) =>
  user?.role === 'admin' || user?.role === 'coordination'

export const isAdmin: Access = ({ req: { user } }) => (user as UserLike)?.role === 'admin'
export const isNationalAccess: Access = ({ req: { user } }) => isNational(user as UserLike)
export const isLoggedIn: Access = ({ req: { user } }) => Boolean(user)
export const anyone: Access = () => true

/** Lecture publique des contenus publiés, tout pour les personnes connectées */
export const publishedOrLoggedIn: Access = ({ req: { user } }) => {
  if (user) return true
  return { _status: { equals: 'published' } } as Where
}

/**
 * National : tout. Référent : seulement les documents rattachés à son groupe
 * (champ `group` du document).
 */
export const ownGroupOrNational =
  (field = 'group'): Access =>
  ({ req: { user } }) => {
    const u = user as UserLike
    if (!u) return false
    if (isNational(u)) return true
    const g = groupId(u)
    if (!g) return false
    return { [field]: { equals: g } } as Where
  }

export const nationalField: FieldAccess = ({ req: { user } }) => isNational(user as UserLike)
