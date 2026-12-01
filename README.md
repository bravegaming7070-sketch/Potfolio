# _IDK — Minecraft Community Manager Portfolio

Front-end portfolio built with **React Native Web (Expo + TypeScript)**.

## Local Development

```bash
npm install
npm run web
```

## Type Check & Production Build

```bash
npm run typecheck
npm run build:web
```

`npm run build:web` outputs a self-contained static site into `dist/` (including security `_headers`, `_redirects`, and `robots.txt`).

## Deploying to Production

- **Vercel:** Connect the repository (or run `npx vercel --prod`). `vercel.json` automatically builds with `npx expo export --platform web`, serves `dist/`, and applies strict CSP/security headers.
- **Netlify:** Connect the repository (or run `npx netlify deploy --prod --dir=dist`). `netlify.toml` handles build, SPA routing, and security headers.
- **Cloudflare Pages:** Set build command to `npx expo export --platform web` and build output directory to `dist`. `public/_headers` and `public/_redirects` are copied automatically into `dist/`.
