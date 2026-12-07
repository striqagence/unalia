# Unalia — site du réseau

Site national **unalia.fr** et sites des groupes (**erstein.unalia.fr**, **strasbourg.unalia.fr**…) dans un seul projet
**Next.js 16 + Payload CMS 3**, base **PostgreSQL**.

Maquette de référence : `Unalia - maquette complete du site.html` (validée en décembre 2026).

## Démarrer en local

Prérequis : Node 22, pnpm (`corepack enable`), Docker (pour la base).

```bash
cp .env.example .env            # puis renseigner PAYLOAD_SECRET (openssl rand -hex 32)
docker compose up -d db         # PostgreSQL local
pnpm install
pnpm seed                       # familles, 19 métiers, groupes, FAQ, réglages (+ admin si SEED_ADMIN_* renseignés)
pnpm dev
```

- Site national : http://localhost:3000
- Site d’un groupe : http://erstein.localhost:3000 (les navigateurs résolvent `*.localhost` tout seuls)
- Back-office : http://localhost:3000/admin

## Commandes

| Commande                               | Rôle                                                                   |
| -------------------------------------- | ---------------------------------------------------------------------- |
| `pnpm dev`                             | serveur de développement                                               |
| `pnpm build` / `pnpm start`            | build et serveur de production                                         |
| `pnpm lint` / `pnpm typecheck`         | qualité du code (lancés aussi par la CI)                               |
| `pnpm seed`                            | contenus de départ (idempotent)                                        |
| `pnpm generate:types`                  | régénère `src/payload-types.ts` après une modification des collections |
| `pnpm generate:importmap`              | à relancer après l’ajout d’un composant personnalisé du back-office    |
| `pnpm migrate:create` / `pnpm migrate` | migrations de base à utiliser en production                            |

## Architecture

```
src/
  proxy.ts                  sous-domaines : erstein.unalia.fr/x → /g/erstein/x (réécriture interne)
  lib/site.ts               domaine racine, URL national / groupe, navigation
  lib/payload.ts            accès aux données côté serveur
  app/(frontend)/(national) pages du site national
  app/(frontend)/g/[group]  pages d’un site de groupe
  app/(payload)             back-office et API Payload
  collections/              modèle de contenus (voir ci-dessous)
  access/                   règles d’accès (national / référent)
  seed/                     contenus de départ repris de la maquette
  fonts/                    Outfit auto-hébergée (pas d’appel à Google Fonts)
public/brand/               logos
```

### Contenus (back-office)

| Collection                      | Contenu                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Groupes                         | un groupe = un territoire = un sous-domaine (`slug`) ; statut actif / en création, lieu, position sur la carte, référent |
| Experts                         | membres, rattachés à un groupe et à un métier                                                                            |
| Familles d’expertises · Métiers | Droit, Chiffres et financement… et les 19 métiers avec leurs « Appelez-le si… »                                          |
| Events                          | par groupe, brouillon / publié, inscriptions                                                                             |
| Articles                        | ressources, un article par mois signé par un expert                                                                      |
| Questions fréquentes            | rangées par page / cible                                                                                                 |
| Demandes reçues                 | besoins des dirigeants, candidatures, propositions de territoire, contacts, inscriptions                                 |
| Réglages du site                | bandeau du haut, contact national, équipe nationale                                                                      |

### Rôles

- **Administrateur** : tout.
- **Coordination nationale** : tous les contenus et toutes les demandes.
- **Référent de groupe** : uniquement son groupe, ses experts, ses events et les demandes qui le concernent.

## Mise en production — à décider

- Hébergement Next.js + PostgreSQL (ex. Vercel + Neon, Scaleway, OVH…).
- DNS : un enregistrement **wildcard** `*.unalia.fr` vers l’hébergement, en plus de `unalia.fr`, et un certificat couvrant `*.unalia.fr`.
- Variables : `DATABASE_URL`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SERVER_URL=https://unalia.fr`, `NEXT_PUBLIC_ROOT_DOMAIN=unalia.fr`.
- Stockage des médias (S3 compatible) et envoi des emails (adaptateur Payload) à brancher.
- En production, passer par les migrations (`pnpm migrate:create` puis `pnpm migrate`) plutôt que la synchronisation automatique du schéma.

## Avancement

Socle technique en place. Les pages affichent un gabarit provisoire (bloc « À intégrer depuis la maquette ») :
l’intégration fidèle de la maquette, page par page, est la prochaine étape.
