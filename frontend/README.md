# Roulette Simulator: web client

React 18 (Create React App) client for the Roulette Simulator game server. See `docs/DEVELOPMENT.md` for setup.

```bash
npm install
npm start          # dev server on http://localhost:3000
npm run build      # production build in build/
```

Settings (`.env.local`, see `env.sample`): `REACT_APP_WS_URL` (default `ws://localhost:8080`) and `REACT_APP_DEMO_PASSWORD` (default `demo`).

`scripts/generate-art.cjs` regenerates every raster image in `src/assets/img` and `public/` from code. It needs `sharp`:
`npm i --no-save sharp && node scripts/generate-art.cjs`.
