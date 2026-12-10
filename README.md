# IDKIsKewl — Minecraft Community Manager Portfolio

Front-end portfolio built with **React Native Web (Expo + TypeScript)**.

## Local Development

```bash
npm install
npm run web
```

## Type Check & Production Build

```bash
npm run typecheck
npm run build
```

`npm run build` outputs a self-contained static site into `dist/` (including security `_headers`, `_redirects`, and `robots.txt`).

## Environment Variables

No `.env` file or API keys are required — this is a pure static front-end site (see `.env.example`).

## Deploying to Production

- **Vercel:** Connect the GitHub repository (or run `npx vercel --prod`). `vercel.json` sets `"framework": null`, builds with `npm run typecheck && npm run build`, serves `dist/`, and applies strict CSP/security headers.
  - Note: If you see `npm warn Unknown env config "cache-dir"` during Vercel's `npm install`, it is a harmless Vercel/npm v11 warning and does not fail the build. You can also set Node.js `22.x` in **Vercel Project Settings -> Build & Deployment -> Node.js Version** if you want cleaner logs.
- **Netlify:** Connect the repository (or run `npx netlify deploy --prod --dir=dist`). `netlify.toml` handles build, SPA routing, and security headers.
- **Cloudflare Pages:** Set build command to `npm run build` and build output directory to `dist`. `public/_headers` and `public/_redirects` are copied automatically into `dist/`.
