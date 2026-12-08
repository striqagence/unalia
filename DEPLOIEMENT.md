# Déploiement — Vercel + Supabase

Hébergement **Next.js/Payload sur Vercel**, base **PostgreSQL sur Supabase**.
Le back-office Payload est servi sur `/admin` par la même app.

## 1. Base de données — Supabase

1. Créer un projet sur [supabase.com](https://supabase.com) (région Europe, ex. `eu-central-1`).
2. Définir un mot de passe de base de données (à conserver).
3. Récupérer la chaîne de connexion : **Project Settings → Database → Connection string → "Connection pooling"** (mode *Transaction*, port `6543`). Elle ressemble à :
   ```
   postgresql://postgres.<ref>:<mot-de-passe>@aws-0-eu-central-1.pooler.supabase.com:6543/postgres?sslmode=require
   ```
   C'est cette URL (pooler) qui va dans `DATABASE_URL` sur Vercel (adaptée au serverless).

## 2. Hébergement — Vercel

1. Sur [vercel.com](https://vercel.com), **New Project → Import** le dépôt `striqagence/unalia`.
2. Framework : Next.js (détecté). Package manager : **pnpm**.
3. **Build Command** : déjà fixée dans `vercel.json` (`pnpm migrate && pnpm build`), qui joue les migrations Payload avant chaque build. Rien à saisir ; ne pas la remplacer dans le tableau de bord.
4. **Variables d'environnement** (Project Settings → Environment Variables) :

   | Variable | Valeur |
   | --- | --- |
   | `DATABASE_URL` | l'URL pooler Supabase ci-dessus |
   | `PAYLOAD_SECRET` | une chaîne aléatoire longue (`openssl rand -hex 32`) |
   | `NEXT_PUBLIC_SERVER_URL` | `https://unalia.fr` |
   | `NEXT_PUBLIC_ROOT_DOMAIN` | `unalia.fr` |

5. Déployer.

## 3. Domaine et sous-domaines des groupes

Les groupes sont servis en sous-domaines (`erstein.unalia.fr`). Il faut donc un **domaine wildcard**, disponible sur le **plan Vercel Pro**.

1. Vercel → Project → **Domains** : ajouter `unalia.fr` **et** `*.unalia.fr`.
2. DNS (chez le registrar) :
   - `unalia.fr` → selon les instructions Vercel (A/ALIAS).
   - `*.unalia.fr` → `CNAME cname.vercel-dns.com` (ou l'enregistrement indiqué par Vercel).
3. Vercel gère le certificat TLS, wildcard inclus.

## 4. Premier contenu

Une fois la base en ligne, créer le contenu de départ et un compte admin. En local, avec `DATABASE_URL` pointant **sur Supabase** et `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` renseignés dans `.env` :

```bash
pnpm seed
```

Sinon, après le premier déploiement, créer le premier utilisateur directement sur `https://unalia.fr/admin`.

> ⚠️ `pnpm seed` est **additif** et prévu pour une **base vide** : à lancer une seule fois, juste après la mise en ligne. Le relancer sur une base déjà remplie recréerait des contenus en double (hors FAQ et compte admin, qui sont dédupliqués).

## 5. À brancher ensuite

- **Stockage des médias** : Vercel étant serverless (disque éphémère), les fichiers uploadés dans le back-office doivent aller sur un stockage **S3**. Supabase fournit un **Storage compatible S3** (Project Settings → Storage) : on ajoutera l'adaptateur `@payloadcms/storage-s3` branché sur ces identifiants. Tant qu'aucun média n'est uploadé depuis le back-office, ce n'est pas bloquant.
- **Emails** (notifications de demandes reçues) : adaptateur email Payload + service d'envoi (SMTP/API) à configurer.

## Notes

- Les migrations vivent dans `src/migrations/`. Pour en créer une nouvelle après un changement de collections : `pnpm migrate:create <nom>` (puis commit).
- En local, la base reste fournie par `docker compose up -d db` (voir `README.md`).
