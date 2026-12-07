# Notes pour le développement

- Langue de l’interface et des contenus : français. Espaces insécables avant `? ! : ;` et dans « ».
- Charte : prune `#3a2140`, corail `#ff6b57` (texte corail sur fond clair : `#ca3e2b`), crème `#faf7f2`, sable `#f1eae1`. Typo Outfit (auto-hébergée, `src/fonts`). Tokens dans `src/app/(frontend)/styles.css`.
- Tout est arrondi (pas de mélange angles droits / arrondis). Tailles de texte : 13 px minimum pour les libellés, 15 px pour les textes.
- Le vocabulaire est « groupe » (jamais « cercle »), « event », « expert », « référent ».
- Une seule action principale pour les dirigeants : « Exposer mon besoin » (`/exposer-mon-besoin`).
- Sous-domaines : ne jamais coder de lien en dur vers un groupe, utiliser `groupUrl()` / `nationalUrl()` (`src/lib/site.ts`).
- Après une modification des collections : `pnpm generate:types`. Vérifier avec `pnpm lint && pnpm typecheck && pnpm build`.
