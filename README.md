# ayaka.id — Shirasagi Sanctuary (Phase 1)

Static, multilingual (EN / ID / ZH), 2D-only fan sanctuary and visual encyclopedia dedicated to **Kamisato Ayaka** (*Genshin Impact*), built with **Astro** and deployed to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321/` (English), `http://localhost:4321/id/` (Indonesian), or `http://localhost:4321/zh/` (Simplified Chinese).

- Preview Christmas / Winter Snow Mode anytime with `?season=christmas` (auto-enabled Dec 15 – Jan 7) or toggle the snowflake pill in the header.
- Disable automatic `/` browser-language redirection with `?nolang=1`.

## Static Build & Preview

```bash
npm run build
npm run preview
```

Output is written as pure static files to `dist/` (including `dist/CNAME`, `dist/sitemap-index.xml`, and `dist/404.html`).

## Planning Docs

- [Project Plan Hub](./docs/ayaka_id_website_plan.md)
- [Phase 1 — The 2D Website](./docs/phase/phase1.md)

## Disclaimer

`ayaka.id` is an independent, non-commercial fan website and is not affiliated with, endorsed by, or sponsored by Cognosphere Pte. Ltd. / HoYoverse.
