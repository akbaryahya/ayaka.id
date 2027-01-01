# ayaka.id — Project Plan Hub

> **Purpose:** Index for the planning documents of **`ayaka.id`** — an unofficial, non-commercial fan website dedicated to **Kamisato Ayaka** (*Genshin Impact*).
> **Language rule (AGENTS.md):** all documentation is written in English only.
> **Status:** Phase 1 is the active focus; Phase 2 and Phase 3 are planned only. Nothing is implemented yet.

---

## Project at a Glance

| Aspect | Value |
| :--- | :--- |
| **Site** | `https://ayaka.id` — fan shrine, visual encyclopedia, and (later) interactive 3D + mini-game |
| **Repository** | `https://github.com/akbaryahya/ayaka.id` |
| **Hosting** | GitHub Pages, static output only, deployed by GitHub Actions, custom domain `ayaka.id` |
| **Framework** | Static-site generator only — **no Next.js** (Astro chosen for Phase 1; see [phase1.md](./phase/phase1.md) §2) |
| **Languages** | English at `/` (default), Indonesian at `/id/`, Simplified Chinese at `/zh/` |
| **Legal** | Unofficial fan site; non-affiliation disclaimer with HoYoverse / Cognosphere required in the footer |

---

## Phase Documents

| Phase | Document | Scope | Status |
| :--- | :--- | :--- | :--- |
| **Phase 1** | [phase1.md](./phase/phase1.md) | **The 2D website** — full content site (Home, About, Style, Gallery, Combat, optional Quotes), Frostflake Editorial design system with dual theme + Moonlit Dark Mode + seasonal Christmas/Winter Snow mode, bespoke Nano Banana custom art (`src/assets/images/custom/`), EN/ID/ZH i18n, SEO, accessibility, GitHub Pages deploy. No 3D. | **Active — current focus** |
| **Phase 2** | [phase2.md](./phase/phase2.md) | **3D Model Studio** (`/model/`) — three.js viewer with animations, pose, layers, view, capture, share links; model extraction/optimization pipeline; poster-first loading. | Planned (after Phase 1) |
| **Phase 3** | [phase3.md](./phase/phase3.md) | **Dating-sim mini-game** (`/sim/`) — PRD only: branching story (ink/inkjs), affection, gifts, endings, reusing the Phase 2 stage. | Future homework / PRD only |

> Start with **[phase1.md](./phase/phase1.md)**. Each phase document is self-contained and is the single source of truth for that phase.

---

## Shared Rules Across All Phases

1. Static files only on GitHub Pages — no server, no functions, no database, no login. Persistent state lives in `localStorage` and URL query params.
2. No Next.js. Static-site tooling only.
3. All user-facing text is localized in `en`, `id`, `zh`; every page emits self-canonical + `hreflang` (`en`, `id`, `zh`, `x-default`).
4. Performance discipline: content pages stay near-zero JS; heavy features (Phase 2 viewer, Phase 3 simulation) are code-split and loaded only on their own route, behind an explicit click where size warrants it.
5. Content Bible, terminology glossary, asset sourcing and the legal disclaimer live in [phase1.md](./phase/phase1.md) §3 and §9 and apply to every later phase.
6. No assets or code copied or hotlinked from third-party fan sites (e.g. `skowt.cc` is a UI/UX reference only).
7. All docs and code comments are written in English (AGENTS.md).
