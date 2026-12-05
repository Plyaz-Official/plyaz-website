# PLYAZ marketing site

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev` and open http://localhost:3000. Run `npm run build` followed by `npm start` for a local production preview.

The marketing routes live in `src/app`. The local Keystatic editor at `/keystatic` writes articles and images to `src/content/insights`. Commit editorial changes and rebuild to publish them. Set `PUBLIC_WEBAPP_BASE_URL` to change the host for news, insight and legal redirects.
