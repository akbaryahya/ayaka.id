# Phase 1 — The 2D Website (`ayaka.id`)

> **Status:** Active phase — the current focus. Plan only, not yet implemented.
> **Language rule (AGENTS.md):** this document is written in English only.
> **Parent document:** [ayaka_id_website_plan.md](../ayaka_id_website_plan.md)
> **Next phases:** [phase2.md](./phase2.md) (3D Model Studio) · [phase3.md](./phase3.md) (dating-sim mini-game, future)

---

## 1. Phase Overview & Goals

Phase 1 builds the complete **2D website**: a static, multilingual, fast, accessible fan shrine and visual encyclopedia for **Kamisato Ayaka** (*Genshin Impact*) at **`https://ayaka.id`**, hosted on **GitHub Pages** from `https://github.com/akbaryahya/ayaka.id`.

**Principles for this phase**

- **2D only.** No WebGL, no three.js, no 3D models/assets in the bundle. The only canvas allowed is a lightweight 2D ambient particle layer (snowflakes / sakura petals).
- **Static only.** No server, no runtime env vars, no functions, no database. Everything interactive is client-side enhancement on top of real HTML.
- **English first, then Indonesian and Chinese.** Every page exists at `/` (EN), `/id/…`, `/zh/…`.
- **Good website first.** Content, typography, art direction, theming, gallery, SEO and accessibility are the product of this phase; the 3D page is added later without reworking the shell.

**Deliverables (Definition of Done in §10.2)**

| # | Deliverable |
| :- | :--- |
| 1 | Astro project outputting a pure static `dist/` with `CNAME`, deployed by GitHub Actions to `ayaka.id` over HTTPS |
| 2 | Design system "Frostflake Editorial" with the dual theme switcher (*Flawless Radiance* / *Springbloom Missive*) |
| 3 | EN pages: `/`, `/about/`, `/style/`, `/gallery/`, `/combat/` (+ optional `/quotes/`) |
| 4 | ID and ZH versions of every page with `hreflang`, localized metadata and sitemap |
| 5 | Gallery with filters, masonry grid, accessible lightbox, and click-to-load official video shelf |
| 6 | Home polish: hero, bento highlights, birthday countdown (September 28), ambient particles with pause toggle + reduced-motion support |
| 7 | SEO, OG images, sitemap, robots.txt, JSON-LD |
| 8 | Lighthouse targets met (§8.1), keyboard + screen-reader pass, legal/disclaimer modal |

**Non-goals (later phases):** 3D model page, model pipeline, any `/model/` route or three.js dependency (Phase 2); dating-sim / visual-novel mini-game (Phase 3).

---

## 2. Research Notes & Decisions (2D-specific)

Full stack decisions live in the parent plan; these are the Phase 1 implementation facts that were verified during research.

| Topic | Finding | Decision for Phase 1 |
| :--- | :--- | :--- |
| **SSG** | Astro is static-first, ships zero JS by default, has native i18n routing (`i18n.defaultLocale`, `locales`, `routing.prefixDefaultLocale`) and emits plain HTML/CSS. | Use **Astro (latest stable, v5+)** with TypeScript. No Next.js. |
| **Images** | `astro:assets` (`Image`, `Picture`, `getImage`) with the default **Sharp** service optimizes images imported from `src/assets/`. Files in `public/` are copied untouched. AVIF gives ~20% smaller files but encodes 5–10× slower; WebP is the safe default. | Gallery/hero sources live in `src/assets/images/` and are rendered through `<Picture>` / `<Image>` with `widths`/`sizes`. WebP default; AVIF only for the hero (build-time cost is acceptable for one image). Static UI icons stay in `public/`. |
| **Sitemap + i18n** | `@astrojs/sitemap` accepts `i18n: { defaultLocale, locales }` and writes `xhtml:link` alternates into each entry. | Enable with `defaultLocale: 'en'`, `locales: { en: 'en', id: 'id', zh: 'zh' }` (optionally map to `en-US`, `id-ID`, `zh-CN`). |
| **Canonical vs hreflang** | A localized page must point its `<link rel="canonical">` at **itself**; pointing `/id/...` at the English URL tells search engines the translation is a duplicate. | One helper derives self-canonical + hreflang set (`en`, `id`, `zh`, `x-default`→EN) from a single path + locale. |
| **YouTube embed** | A standard YouTube iframe costs ~500 KB+ and sets cookies before play. `lite-youtube-embed` (Paul Irish) is a tiny facade web component that swaps in the iframe on tap (note: its default is `autoplay=1`, and iOS Safari gets a pre-warmed hidden player). | Use `lite-youtube-embed` (or an equivalent 20-line facade) on `/gallery`; never a raw iframe on load. |
| **Modals** | Native `<dialog>` with `showModal()` gives focus trapping, `Esc` handling and a backdrop for free; background content can be made `inert`. | Lightbox, outfit detail and the legal modal use `<dialog>`. |
| **CJK fonts** | Full CJK fonts are multi-MB (unusable within the font budget). | Ship **subset** woff2 files (`glyphhanger` / `subset-font`) containing only used glyphs, with `unicode-range` and system-serif fallback; budget ≤ 60 KB. |
| **Theme flash** | Theme is applied from `localStorage` before first paint via a tiny inline script in `<head>` (`is:inline`). | No flash of the wrong theme; default is *Flawless Radiance*. |
| **Page transitions** | Astro `<ClientRouter />` (View Transitions) is optional and re-runs scripts on navigation. | **Skip in Phase 1** unless polish time remains; if added, gate on `prefers-reduced-motion` and verify lightbox/particles still initialize. |
| **GitHub Pages** | Static files only; site ≤ 1 GB and ≤ 100 GB/month bandwidth (soft); 10 builds/hour; no server redirects; `CNAME` file is deleted if a build wipes the publish dir. | Keep `CNAME` in `public/`; language detection is client-side only; publish via `actions/deploy-pages`. |
| **No-JS baseline** | Content pages must render complete content without JavaScript. | All content is pre-rendered HTML; JS only adds particles, countdown, tabs, lightbox, copy-to-clipboard, video facades. |

---

## 3. Content Bible: Kamisato Ayaka

Verified source material for all Phase 1 pages. Every human-readable string must exist in `en`, `id`, and `zh` (§6.2).

### 3.1 Profile & Biodata

| Attribute | Detail |
| :--- | :--- |
| **Full Name** | Kamisato Ayaka (神里綾華 / *Kamisato Ayaka*) |
| **Titles & Epithets** | *Frostflake Heron*, **Shirasagi Himegimi** (白鷺の姫君 — "Princess of the White Heron"), Miss Kamisato |
| **Region & Affiliation** | Inazuma — **Yashiro Commission** (Kamisato Clan) |
| **Birthday** | September 28 |
| **Element (Vision)** | Cryo |
| **Weapon** | Sword (katana in lore) |
| **Constellation** | *Grus Nivis* (Snow Heron) |
| **Rarity & Release** | 5-Star — released in Version 2.0 (July 21, 2021) |
| **Special Dish** | **"Snow on the Hearth"** (special variant of *Sakura Mochi*) |
| **Voice Actors** | **JP:** Saori Hayami · **EN:** Erica Mendez · **CN:** Xiao N · **KR:** Lee Yoo-ri |

### 3.2 Personality & Lore

Kamisato Ayaka is the eldest daughter of the noble Kamisato Clan, which leads the **Yashiro Commission** — the Inazuman institution responsible for cultural affairs, sacred ceremonies, and public welfare. Together with her older brother **Kamisato Ayato** (head of the clan), they divide their duties: Ayato handles politics and governance behind the scenes, while Ayaka is the warm public face who oversees internal clan affairs and meets the people directly.

- **The public side (*Shirasagi Himegimi*):** Graceful, wise, disciplined, meticulous, and deeply respected by the people of Hanamizaka and all of Inazuma because she personally steps in to help with their problems.
- **The private side (an ordinary girl):** Her high noble status keeps most people from becoming close friends. Deep down, Ayaka longs for a normal life, true friends she can go to festivals with, and freedom from the weight of social expectation.
- **Role in the main story:** A central figure in the opening Inazuma *Archon Quest*, where she asks the Traveler for help opposing the Raiden Shogun's *Vision Hunt Decree*.
- **Signature Story Quest (*Grus Nivis Chapter: Act I — "The Whispers of the Crane and the White Rabbit"*):** Following her late mother's notes about a mysterious figure called "Tsubaki" (revealed to be another side of her mother), Ayaka learns to live without regret. The climax has her inviting the Traveler to the festival on Amakane Island, writing a wish on the prayer board, gifting the **White Heron Hairpin**, and then dancing in the waters of **Chinju Forest** under the moonlight.

### 3.3 Likes, Hobbies, Dislikes & Trivia

- **Traditional arts & skills:** Tea ceremony, chess/shogi, swordsmanship (*Kamisato Art*), poetry, and calligraphy. Her tutors judge that she already exceeds noble standards with both brush and blade.
- **Ikebana lover and patron:** Since childhood she has had extraordinary flower-arranging talent, surpassing senior arrangers. The *Irodori Festival* reveals (via Saimon Eri) that Ayaka regularly funds the preservation of Inazuman floral art — sometimes from her own savings — so more people fall in love with *ikebana*.
- **Light novel reader:** Secretly enjoys light novels from Yae Publishing House. Volume 5 of *"A Legend of Sword"* and *"The Princess of the Fallen Nation"* — missing from the shop — turn out to be kept in the study at Yashiro Commission headquarters.
- **Food preferences:**
  - **Likes:** Warm tea, soft traditional dishes such as *Sakura Mochi* (her specialty is *"Snow on the Hearth"*), and she is very enthusiastic about trying food from outside Inazuma (such as learning to make *Mushroom Pizza* with the Traveler).
  - **Dislikes:** Overly greasy food.
- **Turned down being an idol 6 times:** In *Teyvat Travel Guide: Inazuma*, Alice notes that she repeatedly invited Ayaka to join a Teyvat idol group, and Ayaka politely declined **six times**.
- **The "Waiting for Ayaka" legend:** She was the only Inazuman character present since the *Closed Beta*, so the community waited nearly a year after launch before finally obtaining her in Version 2.0.
- **Key relationships:**
  - **Kamisato Ayato:** The older brother she deeply respects and relies on to carry the clan name.
  - **Thoma:** The Kamisato household retainer and her closest friend, always lightening the mood.
  - **Yoimiya:** An energetic, cheerful friend — the perfect contrast to Ayaka's composure.
  - **Traveler:** A special friend with whom she feels she can be herself without the noble mask.

### 3.4 Fashion & Design Motifs

1. **Flawless Radiance (default outfit — Inazuma formal samurai-kimono)**
   - **Silhouette & elements:** Wide-sleeved kimono, *andon hakama*-style pleated skirt, light armor plates at waist and chest, large back bow, *tabi*, and a folding-fan accessory.
   - **Hair & signature features:** Silver-blue hair with straight bangs, a *hime cut* with tied side locks, a high ponytail, gray-blue eyes, and a small mole under her left eye.
   - **Visual motifs:** Cherry blossoms, camellias (*tsubaki*), traditional waves, and snowflake crystals.
2. **Springbloom Missive (alternate outfit — Version 3.4, Fontaine-inspired)**
   - **Concept:** A travel dress inspired by Fontaine noble gowns from a light-novel illustration.
   - **Silhouette & elements:** Classic European/Fontaine gown with a flared skirt (*pannier*), waistcoat, khaki French straw hat with tiny flowers, braided-circle hairstyle, cherry-blossom gradient pink ribbons, white socks, and retro brown lace-up heeled shoes.
   - **Hanakotoba (flower language) symbolism:**
     - *Pansy:* "Please long for me."
     - *Lavender:* "I have been waiting for you."
     - *Red & white roses:* Deep affection and sincerity of heart.
     - *Sakura:* A place to leave thoughts and memories.
     - *Camellia (tsubaki):* Unassuming gentleness.

### 3.5 Combat Kit & Build

| Category | Name | Mechanic Summary |
| :--- | :--- | :--- |
| **Normal Attack** | *Kamisato Art: Kabuki* | Up to 5 rapid sword slashes; *Charged Attack* releases a burst of sword-ki that penetrates enemies. |
| **Elemental Skill** | *Kamisato Art: Hyouka* | Summons blooming ice, launching nearby enemies and dealing AoE Cryo DMG (10 s cooldown). |
| **Alternate Sprint** | *Kamisato Art: Senho* | Transforms into swift frost mist that can glide over water; on reappearance applies Cryo and infuses her sword with Cryo. |
| **Elemental Burst** | *Kamisato Art: Soumetsu* | Releases the advancing blizzard *Frostflake Seki no To*, slashing enemies repeatedly before detonating (20 s cooldown, 80 Energy). |
| **Passive 1** | *Amatsumi Kunitsumi Sanctification* | After using *Hyouka*, Normal & Charged Attack DMG is increased by 30% for 6 s. |
| **Passive 2** | *Kanten Senmyou Blessing* | If the Cryo from the end of *Senho* hits an enemy, restores 10 Stamina and grants +18% Cryo DMG Bonus for 10 s. |
| **Passive 3** | *Fruits of Shinsa* | 10% chance to obtain double results when crafting Sword Ascension Materials. |

**Constellations (*Grus Nivis*):**
- **C1 — Snowswept Sakura:** Cryo Normal/Charged Attacks have a 50% chance to reduce *Hyouka*'s cooldown by 0.3 s.
- **C2 — Blizzard Blade Seki no To:** *Soumetsu* releases 2 additional smaller snowstorms (each 20% of the main storm's DMG).
- **C3 — Frostbloom Kamifubuki:** *Soumetsu* level +3.
- **C4 — Ebb and Flow:** Enemies hit by *Soumetsu* have their DEF reduced by 30% for 6 s.
- **C5 — Blossom Cloud Irutsuki:** *Hyouka* level +3.
- **C6 — Dance of Suigetsu:** Every 10 s, gains the *Usurahi Butou* buff, increasing Charged Attack DMG by 298%.

**Quick build guide:**
- **Best weapons:** *Mistsplitter Reforged* (5★ signature); 5★ alternatives *Haran Geppaku Futsu* / *Primordial Jade Cutter*; F2P 4★ *Amenoma Kageuchi* (Inazuma craftable).
- **Artifacts:** *4pc Blizzard Strayer* (classic Freeze teams) or *4pc Marechaussee Hunter* (with Furina).
- **Stat priority:** Sands ATK% · Goblet Cryo DMG Bonus · Circlet CRIT DMG (or ATK% if CRIT is overcapped); substats: Energy Recharge (120–140%) → CRIT DMG → ATK% → CRIT Rate.

### 3.6 Iconic Quotes & Official Media

**Quotes for the hero and `/quotes`:**
- *"A blade embraces its duty as a jeweler cherishes their gems."* (most iconic idle line)
- *"Feathers fleeting wet / the white heron treads water / a sight without flaw."* (poem in the *Kamisato Art: Senho* description)
- *"Clouds shroud the moonlit night. Longing descends like a fog, filling the one detained with wanderlust."* (*Kamisato Art: Hyouka* description)
- *"The blizzard veils the heron's thoughts, pity heavy in its heart."* (*Kamisato Art: Soumetsu* description)

**Official videos (video shelf on `/gallery`):**
- Character Teaser: *"Kamisato Ayaka: The Homeward Heron"*
- Character Demo: *"Kamisato Ayaka: Camellia in Winter Snow"*
- Short Trailer: *"Tsubaki in Thawing Snow"*
- Collected Miscellany: *"Kamisato Ayaka: Frostflake Heron"*

> During implementation, resolve each video's YouTube ID once and store it in `src/data/quotes.ts` (`videos[]`), using a locally cached thumbnail in `src/assets/` instead of hotlinking `i.ytimg.com`.

### 3.7 Terminology Glossary (EN / ID / ZH)

Used consistently by the i18n layer. Chinese terms marked **(verify)** must be confirmed against the official in-game localization during the translation QA pass; the ID column is a working translation in the same sense.

| EN | ID (working) | ZH |
| :--- | :--- | :--- |
| Kamisato Ayaka | Kamisato Ayaka | 神里绫华 |
| Frostflake Heron | Frostflake Heron | 白鹭霜华 |
| Shirasagi Himegimi | Shirasagi Himegimi | 白鹭公主 |
| Inazuma | Inazuma | 稻妻 |
| Yashiro Commission | Yashiro Commission (Komisi Yashiro) | 社奉行 |
| Kamisato Clan | Klan Kamisato | 神里家 |
| Kamisato Art | Seni Kamisato (Kamisato Art) | 神里流 |
| Cryo | Cryo | 冰 |
| Vision | Vision | 神之眼 |
| Constellation *Grus Nivis* | Konstelasi *Grus Nivis* | 白鹭座 (verify) |
| Character sheet | Lembar karakter | 角色设定图 |
| Copy HEX | Salin HEX | 复制 HEX |
| Skill & constellation names | keep EN skill names with ID gloss | official CN skill names (verify) |

---

## 4. Design System & Visual Identity

### 4.1 Aesthetic Concept: *"Frostflake Editorial"*

A modern Japanese art magazine blended with soft ice crystal and cherry petals. Avoid crowded wiki tables and ads: generous whitespace, thin gold/silver accent rules, frosted-glass cards, editorial type scale.

### 4.2 Dual Theme Switcher (signature feature)

`[data-theme="radiance"]` (default) and `[data-theme="springbloom"]` on `<html>`, set before first paint from `localStorage` (`ayaka.theme`), toggled in the navbar.

| Color Token | Theme 1: **Flawless Radiance** (default / Cryo) | Theme 2: **Springbloom Missive** (Fontaine Pastel) |
| :--- | :--- | :--- |
| `--bg` main background | `#F4F8FB` (Ice Washi White) | `#FBF7F4` (Fontaine Cream Lace) |
| `--surface` card | `#FFFFFF` @ 0.85 opacity + `backdrop-blur` | `#FFFDFB` with border `#EADBD2` |
| `--text` primary | `#1B263B` (Kamisato Deep Navy) | `#2B252E` (Warm Charcoal Ink) |
| `--text-muted` secondary | `#4E627F` (Slate Mist) | `#6E5E68` (Muted Mauve) |
| `--accent` primary | `#6C9BD2` (Cryo Periwinkle) | `#7DAEE0` (Sky Ribbon Blue) |
| `--accent-2` secondary | `#E89BAE` (Sakura Blossom Pink) | `#E07E98` (Spring Rose Pink) |
| `--trim` highlight | `#C9A96E` (Inazuma Crest Gold) | `#C6AE8A` (Khaki Straw Gold) |
| `--border` hairline | `rgba(27,38,59,0.10)` | `#EADBD2` |

Rules: both themes must pass WCAG AA for body text (≥ 4.5:1); no hard-coded colors in components (tokens only); theme transition ≤ 200 ms and disabled under `prefers-reduced-motion`.

### 4.3 Typography

- **Display / headings:** `Cormorant Garamond` or `Playfair Display`.
- **Decorative Japanese / Chinese sub-labels:** `Shippori Mincho` for Japanese (`神里綾華`, `白鷺の姫君`); a **subset** CJK face for the Chinese locale, ≤ 60 KB per subset, `unicode-range`, system-serif fallback.
- **Body / UI:** `Plus Jakarta Sans` or `Inter`.
- Self-hosted `woff2` in `public/fonts/` (or imported from `src/assets/fonts/`), `font-display: swap`, preload only the display face; document the exact subset command in `scripts/fonts/`.

### 4.4 Micro-interactions & Motion

- **Ambient canvas particles (2D):** light snowflakes and cherry petals drifting in the Hero; must honor `prefers-reduced-motion` and offer a *Pause effects* toggle; choice persisted in `localStorage` (`ayaka.fx`). Pause when the tab is hidden and when the canvas leaves the viewport (`IntersectionObserver`), cap DPR at 2, and keep particle count modest (≤ 40 desktop / ≤ 18 mobile).
- **Senho frost ripple:** soft ice ripple on hover for primary buttons and gallery cards.
- **Folding-fan reveal:** transition when opening outfit detail dialogs or switching tabs.
- **Scroll reveal:** CSS-only `animation-timeline: view()` enhancement where supported, with a no-animation fallback.

---

## 5. Pages & Feature Specs

Routes below are the English ones; every route is duplicated under `/id/…` and `/zh/…`. Navbar order: **Home · About · Style · Gallery · Combat** (+ *Quotes* if built), then `EN · ID · 中文`, then the theme toggle. `/model/` is **not** in the Phase 1 nav.

### 5.1 `/` — Home (*Shirasagi Sanctuary*)

1. **Hero (full viewport):** key visual (AVIF/WebP via `<Picture>`, art-directed desktop/mobile crop), large `Kamisato Ayaka` title, vertical sub-text `神里綾華 · 白鷺の姫君`, one iconic quote, CTAs *"Meet Ayaka"* → `/about/` and *"View Gallery"* → `/gallery/`. The 2D particle canvas sits behind the text at low opacity.
2. **Theme Preview Strip:** side-by-side mini preview of *Flawless Radiance ↔ Springbloom Missive*; clicking the inactive half switches the theme.
3. **Bento Highlights:** four cards → *About*, *Style & Wardrobe*, *Gallery*, *Combat & Quotes*, each with an optimized thumbnail.
4. **Birthday Countdown Widget:** live countdown (days/hours/minutes/seconds) to the next **September 28 00:00** in the visitor's local timezone; on the day itself it shows the special birthday message instead of zeros. Rendered server-side with a static placeholder (`—`) and hydrated by a tiny inline script; no layout shift.
5. **Quote Carousel / Rotator:** 3–4 iconic quotes with attribution; respects reduced-motion (manual controls only when motion is reduced).

**Acceptance:** content complete without JS; CLS < 0.05; hero LCP image preloaded with `fetchpriority="high"`; theme toggle works before any other JS.

### 5.2 `/about/` — About Ayaka (*Profile, Lore & Likes*)

1. **Character Profile Card:** biodata table (§3.1), Cryo Vision badge, *Grus Nivis* constellation, 4 voice actors.
2. **Story & Personality Narrative:** Kamisato Clan lore, *Shirasagi Himegimi* vs. ordinary girl, *Grus Nivis* Story Quest highlight (Chinju Forest dance) as an editorial two-column layout.
3. **Likes, Hobbies & Trivia Grid:** bento cards for *Ikebana*, *Tea Ceremony*, *Light Novels*, *Snow on the Hearth*, *Greasy food (dislike)*, and the *6× Alice refusal* story.
4. **Character Relationships:** four cards (Kamisato Ayato, Thoma, Yoimiya, Traveler) with a short line each and an SVG crest/frame; no external images required.
5. **Glossary Tooltip:** first mention of *Shirasagi Himegimi*, *Yashiro Commission*, *Grus Nivis* carries a `<abbr>`/popover definition in the current locale.

**Acceptance:** all facts match §3 exactly; no untranslated leftovers in ID/ZH; semantic headings (`h1` once, `h2` per section).

### 5.3 `/style/` — Style & Wardrobe

1. **Interactive Outfit Showcase:** tab toggle **Flawless Radiance** vs **Springbloom Missive** (real buttons with `role="tab"`/`aria-selected`, works with `Left`/`Right` keys), each with a large image, silhouette notes and design inspiration.
2. **Design Motifs & Hanakotoba Breakdown:** motifs (folding fan, back bow, *hime cut*, khaki French hat) and the 5 *Springbloom Missive* flowers with their meanings (§3.4).
3. **Ayaka Color Palette Swatches:** two rows (one per outfit) of clickable swatches; each copies its HEX via `navigator.clipboard.writeText` with an accessible "Copied" live-region announcement and a fallback for non-secure contexts. No JS → the HEX is still selectable text.

**Acceptance:** tabs reachable and operable by keyboard; copy works on `https://ayaka.id`; swatch labels include the color name + HEX.

### 5.4 `/gallery/` — Gallery & Asset Library

1. **Filter bar:** *All*, *Official Art*, *Springbloom Missive*, *Birthday Art*, *Namecards*, *Character Sheets*, *Icons & Kit*, *Chibi & Stickers*, *In-Game Screenshots*. Filtering is progressive: links/buttons with `aria-pressed`, hidden items via `hidden`, no layout jump; URL hash optional (`#springbloom`) for shareable filters.
2. **Masonry grid:** CSS multi-column masonry (`columns` + `break-inside: avoid`) with responsive column counts (1 / 2 / 3 / 4); every item is a `<button>` (or `<a>`) with an accessible name; images are `<Picture>` WebP with intrinsic `width`/`height`, `loading="lazy"`, `decoding="async"`, and a blurred LQIP or solid-token placeholder; the first 4–6 items are eager.
3. **Lightbox (`<dialog>`):** full-resolution image, caption, release year/event, credit + source link, prev/next buttons, counter (`3 / 24`), keyboard `Esc` / `←` / `→`, focus returns to the triggering thumbnail, background `inert`.
4. **Official Video Shelf:** four click-to-load `lite-youtube` facades (local thumbnail + play badge + title), placed after the image grid; no third-party request before the click.

**Acceptance:** lightbox fully keyboard-operable; no horizontal scroll at 320 px; filter + lightbox work with 40+ items without jank; all assets credited.

### 5.5 `/combat/` — Combat & Build

1. **Talents** tab: Normal Attack, Elemental Skill, Alternate Sprint (*Senho*), Elemental Burst, 3 Passives — each with icon, name, and the official poetic description.
2. **Constellations (C1–C6)** tab: icon, name, concise effect.
3. **Recommended Build** tab: weapons (*Mistsplitter Reforged* / *Haran Geppaku Futsu* / *Primordial Jade Cutter* / *Amenoma Kageuchi*), artifact sets (*Blizzard Strayer* / *Marechaussee Hunter*), stat priority.

**Acceptance:** tabs keyboard-operable; content readable in a single column at mobile; icons have text labels (no icon-only meaning).

### 5.6 `/quotes/` — Quotes *(optional in Phase 1, can slip to Phase 2 pre-work)*

- Filterable by *Combat*, *Idle*, *Lore*, *Birthday*; each quote in the current locale plus the Japanese original where applicable; copy-quote button.
- If skipped, the quotes still appear on Home and in `/about/`.

### 5.7 Global shell

- **Navbar:** sticky, translucent (`backdrop-blur`), logo/crest + `ayaka.id`, page links (current page `aria-current="page"`), `EN · ID · 中文` switcher, theme toggle, mobile hamburger (`<dialog>` or `<details>` based menu, no JS dependency for opening is optional but JS allowed).
- **Footer:** non-affiliation disclaimer (§9), links to About/Style/Gallery/Combat, source repo link, "Built with Astro" note, legal/contact modal trigger, language + theme switchers repeated.
- **404 page:** localized `404.astro` with links home; GitHub Pages serves `404.html` from the repo root — Astro writes `dist/404.html` (plus localized copies are not needed; keep one EN-centric 404 with language links).

---

## 6. Internationalization (i18n) Architecture

### 6.1 Locales & URLs

| Locale | Code | URL prefix | Notes |
| :--- | :--- | :--- | :--- |
| English | `en` | none — `/`, `/about/`… | Default, `x-default`; authored first |
| Indonesian | `id` | `/id/…` | Natural tone; keep official EN skill/character names in parentheses on first mention |
| Simplified Chinese | `zh` | `/zh/…` | Official CN names from §3.7; verify uncertain terms |

**Configuration**

```js
// astro.config.mjs (essentials)
export default defineConfig({
  site: 'https://ayaka.id',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id', 'zh'],
    routing: { prefixDefaultLocale: false, fallbackType: 'rewrite' },
  },
  integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', id: 'id', zh: 'zh' } } })],
});
```

- Pages for `id` and `zh` are generated from `src/pages/[lang]/…` with `getStaticPaths` restricted to `['id', 'zh']` (or explicit `src/pages/id/`, `src/pages/zh/` folders). Pick one approach and use it everywhere.
- Every page's `<head>` contains: self-referencing `canonical`, `hreflang` for `en`, `id`, `zh`, and `x-default` → EN URL; `<html lang>` and `og:locale` / `og:locale:alternate`.
- **No server redirect.** On `/` only, an inline script may redirect to `/id/` or `/zh/` when `navigator.language` matches and no `ayaka.lang` preference exists; never redirect when `navigator.webdriver` is true or `?nolang=1` is present.

### 6.2 Data model & dictionaries

```ts
export type Locale = 'en' | 'id' | 'zh';
export type Localized<T = string> = Record<Locale, T>;

export interface GalleryItem {
  id: string;
  title: Localized;
  category: 'official' | 'springbloom' | 'birthday' | 'namecard' | 'sheet' | 'icon' | 'chibi' | 'screenshot';
  src: string;                 // import key or /images/gallery/… (see §7.4)
  width: number; height: number;
  caption: Localized;
  releaseYear?: string;
  sourceLabel: string;
  sourceUrl?: string;
}

export interface VideoItem {
  id: string;                  // YouTube video id
  title: Localized;
  kind: 'teaser' | 'demo' | 'trailer' | 'miscellany';
  thumb: string;               // local thumbnail in src/assets/
}
```

- **UI strings:** `src/i18n/{en,id,zh}.ts` export a typed `Dictionary` (keys for nav, footer, buttons, labels, dialog titles, aria-labels). `t(locale, key)` helper; a missing key in `en` fails the build; a missing key in `id`/`zh` warns and falls back to `en`.
- **Content:** `src/data/{profile,trivia,outfits,combat,quotes,gallery,videos}.ts` with `Localized` fields.
- **Helpers:** `localizedPath(locale, path)` → `/about/` for `en`, `/id/about/` for `id`; `getAlternates(path)` → `{ en, id, zh }` for hreflang + switcher.
- **Dates/numbers:** format with `Intl.DateTimeFormat`/`Intl.NumberFormat` using the page locale (`id-ID`, `zh-CN`, `en-US`); never hard-code month names.

### 6.3 Language switcher

- Control `EN · ID · 中文` in the navbar/footer; links go to the **same page** in the target locale (real `<a href>` so crawlers can follow them), then JS stores `ayaka.lang`.
- On first visit to a non-EN page with `?nolang=1`, no redirect happens (escape hatch).

---

## 7. Technical Architecture

### 7.1 Stack summary

| Layer | Choice |
| :--- | :--- |
| Generator | **Astro** (latest stable, v5+), static output, TypeScript |
| Styling | CSS custom properties (tokens) + component-scoped styles; Tailwind v4 optional |
| Images | `astro:assets` (`<Picture>`, `<Image>`, `getImage`) with Sharp; sources in `src/assets/images/` |
| Fonts | Self-hosted subset `woff2` in `public/fonts/` |
| Motion | CSS transitions + small vanilla TS scripts (particles, countdown, tabs, lightbox) |
| Video | `lite-youtube-embed` facades |
| SEO | `@astrojs/sitemap` (i18n), canonical + hreflang helper, OG images in `public/og/`, JSON-LD |
| Hosting | GitHub Pages via Actions; custom domain `ayaka.id` |
| JS budget | Content pages ship only their small progressive scripts; no framework runtime |

### 7.2 Project structure (Phase 1 scope)

```text
ayaka.id/                                    # site repo: github.com/akbaryahya/ayaka.id
├── .github/workflows/deploy.yml
├── astro.config.mjs                         # site, i18n, sitemap
├── package.json · tsconfig.json
├── public/
│   ├── CNAME                                # "ayaka.id"
│   ├── robots.txt · favicon.svg · favicon.ico
│   ├── fonts/                               # subset woff2 files
│   ├── og/                                  # og-default.jpg, og-about.jpg, og-gallery.jpg, …
│   └── images/icons/                        # small static UI glyphs (SVG)
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── hero/                        # key visual (desktop + mobile crops)
│   │   │   ├── outfits/                     # radiance/, springbloom/
│   │   │   ├── gallery/                     # gallery sources (webp)
│   │   │   └── thumbs/                      # local YouTube thumbnails
│   │   └── fonts/                           # optional font sources
│   ├── layouts/BaseLayout.astro             # html lang, canonical, hreflang, meta, theme/lang boot
│   ├── components/
│   │   ├── layout/      Navbar · Footer · LanguageSwitcher · ThemeToggle · LegalDialog
│   │   ├── effects/     SakuraFrostCanvas (2D)
│   │   ├── home/        HeroSection · ThemePreviewStrip · BentoHighlights · BirthdayCountdown · QuoteRotator
│   │   ├── about/       ProfileCard · TriviaGrid · RelationshipGrid
│   │   ├── style/       OutfitTabs · HanakotobaList · PaletteSwatches
│   │   ├── gallery/     GalleryGrid · LightboxDialog · VideoShelf
│   │   ├── combat/      TalentTabs · ConstellationList · BuildGuide
│   │   └── ui/          GlassCard · SectionHeader · QuoteBlock · SeoHead
│   ├── scripts/         particles.ts · countdown.ts · tabs.ts · lightbox.ts · copy-hex.ts · lang.ts
│   ├── data/            profile · trivia · outfits · combat · quotes · gallery · videos · site
│   ├── i18n/            en.ts · id.ts · zh.ts · index.ts · paths.ts
│   ├── pages/
│   │   ├── index.astro · about.astro · style.astro · gallery.astro · combat.astro · quotes.astro · 404.astro
│   │   └── [lang]/      index.astro · about.astro · style.astro · gallery.astro · combat.astro · quotes.astro
│   └── styles/          tokens.css · global.css · themes.css
└── scripts/
    └── fonts/           subset commands + notes
```

### 7.3 Deployment — GitHub Pages + `ayaka.id`

**`.github/workflows/deploy.yml` (essentials)**

```yaml
name: Deploy ayaka.id
on:
  push: { branches: [main] }
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: withastro/action@v3        # installs deps, runs `astro build`, uploads dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: { name: github-pages, url: ${{ steps.deployment.outputs.page_url }} }
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- Keep `public/CNAME` containing `ayaka.id` so the artifact always includes it.
- **DNS:** apex `A` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` `CNAME` → `akbaryahya.github.io`; repo Settings → Pages → Custom domain `ayaka.id`; wait for the certificate; enable **Enforce HTTPS**.
- **Without the custom domain** the site would be `https://akbaryahya.github.io/ayaka.id/`; then set `site: 'https://akbaryahya.github.io'` + `base: '/ayaka.id/'` and route every asset/link through a `withBase()` helper. Phase 1 assumes the custom domain, `base` = `/`.
- Cache: content-hashed `_astro/*` bundles are immutable; images get stable names with a version suffix when replaced (`ayaka-keyart-v2.webp`).
- No server redirects: `/id` → `/id/` is handled by GitHub Pages' directory index; trailing-slash consistency must be enforced by the path helper (always emit trailing slash).

### 7.4 Image handling rules

- Put optimized WebP sources in `src/assets/images/…`; import them and render with `<Picture formats={['avif','webp']}>` only where the AVIF gain matters (hero, large outfit art), otherwise `<Image format="webp">`.
- Always pass `alt` from a localized field, `widths`, `sizes`, and (for LCP) `loading="eager"` + `fetchpriority="high"`. Everything below the fold stays lazy.
- Gallery lightbox "full" image = largest generated variant (`widths` up to 1600 px), not the raw original.

---

## 8. Quality Gates

### 8.1 Performance, SEO & accessibility budgets

| Budget | Target |
| :--- | :--- |
| JS on content pages | ≤ 15 KB gzip total of first-party progressive scripts (particles + countdown + UI) |
| CSS | ≤ 40 KB gzip |
| Fonts | ≤ 250 KB total including CJK subset (≤ 60 KB) |
| Hero LCP image | ≤ 180 KB desktop AVIF/WebP, ≤ 80 KB mobile |
| Gallery item (grid thumb) | ≤ 120 KB; any single gallery source file ≤ 500 KB |
| Page weight (Home, desktop) | ≤ 1.2 MB including fonts and hero |
| Lighthouse (mobile, throttled) | Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100 |
| Core Web Vitals | LCP < 2.5 s, CLS < 0.05, INP < 200 ms |

- **SEO:** localized `<title>`/`<meta name="description">` per page, `og:*` + `twitter:card` + `og:image` per page, self-referencing canonical, full `hreflang` set, `@astrojs/sitemap` with i18n alternates, `robots.txt` pointing at the sitemap, JSON-LD (`WebSite` + character `Person`-style block on `/about/`), `lang` attributes and localized 404.
- **Accessibility checklist:** one `h1` per page; logical heading order; visible `:focus-visible` styles in both themes; all interactive controls are `<button>`/`<a>` (no clickable `div`); tabs use `role="tablist"/"tab"/"tabpanel"` + arrow keys; lightbox uses `<dialog>`; `aria-live` for copy-to-clipboard and countdown-on-day; decorative icons `aria-hidden`; images have localized `alt`; contrast ≥ 4.5:1 in both themes; `prefers-reduced-motion` disables particles, reveal animations and theme cross-fade; page usable at 200% zoom and 320 px width; skip-to-content link.

### 8.2 Functional QA checklist

- [ ] Every page renders complete content with JavaScript disabled (except particle/countdown/tab/lightbox enhancements).
- [ ] Theme toggle: switches instantly, persists after reload, no flash on load, applies to every page.
- [ ] Language switcher: stays on the same page in the target language; `html lang`, `hreflang`, `canonical`, `og:locale` all correct on all 3 × N pages.
- [ ] All EN keys exist in ID and ZH (no fallback warnings in build output); glossary terms match §3.7.
- [ ] Gallery: filter, lightbox (mouse + keyboard + focus return + `Esc`), video facade loads iframe only on click.
- [ ] Birthday countdown correct across timezones (test with a mocked date of Sep 27 23:59 and Sep 28 00:01).
- [ ] `dist/CNAME` exists and contains `ayaka.id`; HTTPS enforced; `http://` → `https://` redirect works on the domain.
- [ ] Build produces zero TypeScript errors and zero missing-key warnings.

### 8.3 Legal gate

- Footer disclaimer present on every page in all 3 locales (§9).
- Credits/sources for every gallery item; no hotlinked third-party images; YouTube only via click-to-load facade.
- No 3D assets, no extracted game model files in this phase.

---

## 9. Asset Sourcing & Legal

1. **Official assets (safe for a non-commercial fan site):** splash/wish art, character card, birthday art (2021–2026), *Springbloom Missive* showcase, official chibi/stickers, namecards, character sheets, talent/constellation icons, in-game screenshots (Chinju Forest / Kamisato Estate). References: [HoYoWiki — Kamisato Ayaka](https://wiki.hoyolab.com/pc/genshin/entry/32?lang=en-us), official Genshin Impact site and YouTube channel.
2. **Fanart (optional):** written permission from the illustrator; credit + profile link in the lightbox caption.
3. **No third-party fan-site assets:** do not copy or hotlink images from `skowt.cc` or similar sites.
4. **Takedown readiness:** assets live under `src/assets/images/` and `public/` so any file can be removed quickly; keep `hello@ayaka.id` (or equivalent) in the legal modal for rights holders.
5. **Required footer disclaimer (all locales):**
   > *"ayaka.id is an independent, non-commercial fan website and is not affiliated with, endorsed by, or sponsored by Cognosphere Pte. Ltd. / HoYoverse. Genshin Impact and all related assets, characters, and trademarks are the property of Cognosphere Pte. Ltd."*
   Provide the ID and ZH translations in `src/i18n/` (legal text must be reviewed for tone; it is not marketing copy).

---

## 10. Build Order, Definition of Done & Master Prompt

### 10.1 Build order

1. **1.1 Repo & hosting** — create `akbaryahya/ayaka.id`; Astro + TS; `astro.config.mjs` (site, i18n, sitemap); `public/CNAME`; deploy workflow; DNS + Enforce HTTPS; verify a "hello" deploy at `https://ayaka.id`.
2. **1.2 Shell & design system** — tokens for both themes, `BaseLayout` (meta/hreflang/canonical/theme+lang boot), Navbar, Footer, ThemeToggle, LanguageSwitcher, LegalDialog, 404.
3. **1.3 i18n foundation** — `src/i18n/{en,id,zh}.ts`, `Dictionary` type, `t()`, `localizedPath()`, `getAlternates()`; `src/data/*` with all EN content from §3.
4. **1.4 Home** — hero, particles, bento, countdown, quote rotator, theme preview strip.
5. **1.5 About + Style** — profile, lore, trivia grid, relationships; outfit tabs, hanakotoba, palette copy-HEX.
6. **1.6 Gallery + Combat** — filters, masonry, lightbox dialog, video shelf; talents/constellations/build tabs; (optional Quotes page).
7. **1.7 Translations** — ID + ZH dictionaries and data, glossary QA, `hreflang`/sitemap audit, localized OG images.
8. **1.8 Polish & audit** — Lighthouse run, a11y pass, reduced-motion pass, image weight pass, legal gate, real content images swapped in.

### 10.2 Definition of Done

- All deliverables in §1 exist on `https://ayaka.id` (HTTPS, custom domain, GitHub Actions deploy from `main`).
- §8.1 budgets met; §8.2 checklist all ticked; §8.3 legal gate passed.
- Repository contains: source, data, docs reference, and a short `README.md` with local dev commands (`npm install`, `npm run dev`, `npm run build`, `npm run preview`).
- The shell is ready for Phase 2: `BaseLayout`, i18n helpers, tokens and nav extension point exist; adding `/model/` must not require refactoring Phase 1 pages.

### 10.3 Master Prompt (copy-paste into an AI coding agent in the IDE)

```text
Read `docs/phase/phase1.md` end to end (and `docs/ayaka_id_website_plan.md` for shared context).
They are the single source of truth for Phase 1 of the ayaka.id website.

Constraints:
- Phase 1 is 2D ONLY: no three.js, no WebGL, no 3D assets, no /model/ page.
- Static site only, hosted on GitHub Pages at https://ayaka.id (repo akbaryahya/ayaka.id). No Next.js. No server functions.
- Stack: Astro (static output) + TypeScript + CSS custom properties + astro:assets (Sharp) + lite-youtube-embed. Output must be a pure static dist/ including CNAME.
- Locales: English default at /, Indonesian at /id/, Simplified Chinese at /zh/. Every page emits self-canonical, hreflang (en, id, zh, x-default), <html lang>, localized meta and og:locale. No visible string is hard-coded in components.
- All docs and code comments in English.

Tasks (follow the build order in §10.1):
1. Scaffold the Astro project with the structure in §7.2, configure site/i18n/sitemap in astro.config.mjs, add public/CNAME and .github/workflows/deploy.yml.
2. Implement "Frostflake Editorial" tokens for both themes (Flawless Radiance default, Springbloom Missive secondary), theme boot inline script, ThemeToggle,
   Navbar, Footer (with the non-affiliation disclaimer), LanguageSwitcher, LegalDialog and 404.
3. Create src/i18n/{en,id,zh}.ts + helpers and src/data/* with the full English Content Bible from §3 as Localized records; add ID and ZH translations using the glossary in §3.7.
4. Build pages /, /about/, /style/, /gallery/, /combat/ (+ optional /quotes/) per §5, including: 2D particle canvas (reduced-motion aware + pause toggle),
   birthday countdown (Sep 28), outfit tabs with keyboard support, hanakotoba breakdown, copy-HEX swatches with aria-live, masonry gallery with filter,
   accessible <dialog> lightbox, click-to-load YouTube facades, combat tabs.
5. Verify: npm run build with zero errors and zero missing-translation warnings; dist/CNAME present; all pages exist in en, id, zh; manual QA against §8.2;
   check output sizes against §8.1 budgets.
```

---

## References

- [Astro — Images (`astro:assets`)](https://docs.astro.build/en/guides/images/)
- [Astro — Internationalization (i18n) routing](https://docs.astro.build/en/guides/internationalization/)
- [Astro — Configuration reference](https://docs.astro.build/en/reference/configuration-reference/)
- [@astrojs/sitemap — i18n option](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [Astro i18n + hreflang SEO case study](https://www.dayfing.dev/blog/astro-i18n-hreflang-seo/)
- [lite-youtube-embed — paulirish](https://github.com/paulirish/lite-youtube-embed) · [lite-youtube web component](https://github.com/justinribeiro/lite-youtube)
- [GitHub Docs — Managing a custom domain for GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub Pages limits](https://supadrop.host/blog/github-pages-limits/)
- [HoYoWiki — Kamisato Ayaka](https://wiki.hoyolab.com/pc/genshin/entry/32?lang=en-us) · [Wikipedia — Kamisato Ayaka](https://en.wikipedia.org/wiki/Kamisato_Ayaka)
- [HoYoLAB — Springbloom Missive outfit design inspirations](https://www.hoyolab.com/article/16533968) · [HoYoLAB — Grus Nivis Chapter: Act I guide](https://www.hoyolab.com/article/28986471) · [Traveler.gg — Kamisato Ayaka talents & constellations](https://traveler.gg/characters/kamisato-ayaka/)
