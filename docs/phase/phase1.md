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
| 2 | Design system "Frostflake Editorial" with dual theme switcher (*Flawless Radiance* / *Springbloom Missive*) and authentic Kamisato visual motifs (*tategaki* vertical script, *kamon* seal, *sensu* fan dividers, *Chinju Forest Moonlight* band) |
| 3 | Original bespoke visual asset suite (7 custom Nano Banana editorial illustrations in `src/assets/images/custom/` + custom inline SVG crest, *Grus Nivis*, & fan motifs) |
| 4 | Seasonal **Christmas / Winter Snow Mode** (*"When It Snows"*): auto-activated during Dec 15 – Jan 7 (plus manual navbar snow toggle & `?season=christmas` preview), multi-depth snowfall canvas, frost-rimmed eaves, *Snow on the Hearth* warm accent, and seasonal quote banner |
| 5 | EN pages: `/`, `/about/`, `/style/`, `/gallery/`, `/combat/` (+ optional `/quotes/`), enriched with interactive *Omikuji* daily quote slip and client-side Amakane *Ema* wish plaque PNG export |
| 6 | ID and ZH versions of every page with `hreflang`, localized metadata, verified EN/ID/ZH glossary (§3.7), and sitemap |
| 7 | Gallery with filters (including *Original Sanctuary Art*), masonry grid, accessible `<dialog>` lightbox, and 5 click-to-load official video facades |
| 8 | Home polish: layered custom hero, seasonal winter banner, bento highlights, birthday countdown (September 28), ambient particles with pause toggle + reduced-motion support |
| 9 | SEO, OG images, sitemap, robots.txt, JSON-LD, Lighthouse targets (§8.1), keyboard + screen-reader pass, legal/disclaimer modal |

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
| **No-JS baseline** | Content pages must render complete content without JavaScript. | All content is pre-rendered HTML; JS only adds particles, seasonal snow toggle, countdown, tabs, lightbox, copy-to-clipboard, *Ema* PNG export, and video facades. |
| **Bespoke art assets** | Relying solely on official screenshots makes fan sites look interchangeable; original atmosphere art anchors brand identity and avoids dependency on external hotlinks. | Maintain 7 bespoke Nano Banana master illustrations directly in `src/assets/images/custom/` (single source of truth, transcoded by Sharp to AVIF/WebP) paired with inline SVG *kamon*/*Grus Nivis*/*sensu* craft. |
| **Christmas / Winter snow** | Static hosting has no server date logic, yet visitors visiting during Christmas/New Year holidays expect seasonal winter atmosphere without bloating the bundle. | Inline `<head>` script checks local date (`Dec 15 – Jan 7`), `?season=christmas|default`, and `localStorage` (`ayaka.season`), setting `data-season="winter"` before first paint (< 1.5 KB gzip total delta with upgraded snowfall mode). |
| **Interactive *Ema* plaque** | Hosting public user comments/wishes requires a backend and moderation, violating static-only rules. | Client-side wooden *Ema* wish plaque rendered on `<canvas>` with downloadable 2D PNG keepsake and optional local browser save (`localStorage`); 100% static, zero backend. |

---

## 3. Content Bible: Kamisato Ayaka

Verified source material for all Phase 1 pages. Every human-readable string must exist in `en`, `id`, and `zh` (§6.2).

### 3.1 Profile & Biodata

| Attribute | Detail |
| :--- | :--- |
| **Full Name** | Kamisato Ayaka (JP: 神里綾華 / CN: 神里绫华 / *Kamisato Ayaka*) |
| **Titles & Epithets** | *Frostflake Heron* (白鹭霜华), **Shirasagi Himegimi** (白鷺の姫君 / 白鹭公主 — "Princess of the White Heron"), Miss Kamisato |
| **Region & Affiliation** | Inazuma — **Yashiro Commission** (社奉行 · Kamisato Clan) |
| **Birthday** | September 28 |
| **Element (Vision)** | Cryo (冰) |
| **Weapon** | Sword (katana in lore) |
| **Constellation** | *Grus Nivis* (雪鹤座 — Snow Heron) |
| **Rarity & Release** | 5-Star — released in Version 2.0 (July 21, 2021) |
| **Special Dish** | **"Snow on the Hearth"** (红炉一点雪 — special variant of *Sakura Mochi*) |
| **Friendship Namecard** | **"Kamisato Ayaka: Folding Fan"** (神里绫华·寒扇) — *"Ayaka does constantly change out the fans she carries with her, of course. If you're buying her some as gifts, forget about summer or throwing fans. Dance or tea fans might make for a decent choice."* |
| **Envisaged Echo** | **"Frostflake Heron"** (Imaginarium Theater Echo Challenge — awards a permanent frost-and-blossom running trail) |
| **Voice Actors** | **JP:** Saori Hayami · **EN:** Erica Mendez · **CN:** Xiao N · **KR:** Lee Yoo-ri |

### 3.2 Personality, Lore & Chronicle (2021–2026)

Kamisato Ayaka is the eldest daughter of the noble Kamisato Clan, which leads the **Yashiro Commission** — the Inazuman institution responsible for cultural affairs, sacred ceremonies, and public welfare. Together with her older brother **Kamisato Ayato** (head of the clan), they divide their duties: Ayato handles politics and governance behind the scenes, while Ayaka is the warm public face who oversees internal clan affairs and meets the people directly.

- **The public side (*Shirasagi Himegimi*):** Graceful, wise, disciplined, meticulous, and deeply respected by the people of Hanamizaka and all of Inazuma because she personally steps in to help with their problems.
- **The private side (an ordinary girl):** Her high noble status keeps most people from becoming close friends. Deep down, Ayaka longs for a normal life, true friends she can go to festivals with, and freedom from the weight of social expectation.
- **Role in the main story:** A central figure in the opening Inazuma *Archon Quest*, where she asks the Traveler for help opposing the Raiden Shogun's *Vision Hunt Decree*.
- **Signature Story Quest (*Grus Nivis Chapter: Act I — "The Whispers of the Crane and the White Rabbit"*):** Following her late mother **Kamisato Kayo**'s notes about a mysterious figure called "Tsubaki" (revealed to be another side of her mother — symbolizing a camellia blooming through winter snow), Ayaka learns to live without regret. The climax has her inviting the Traveler to the festival on Amakane Island, writing a wish on the prayer board, gifting the **White Heron Hairpin**, and then dancing in the waters of **Chinju Forest** under the moonlight.
- **Chronicle of major appearances (for the `/about/` timeline):**
  - **Closed Beta → v2.0 (2020–2021):** Present since Closed Beta, inspiring the year-long *"Waiting for Ayaka"* community legend before debuting in Inazuma's launch.
  - **v2.6 — *Hues of the Violet Garden* (Irodori Festival):** Organizes cultural festivities behind the scenes and is revealed (via Saimon Eri) to quietly fund traditional Inazuman *ikebana*.
  - **v3.4 — *Warrior's Spirit*:** Serves as the Archon's Emissary (*Divine Envoy*) in an exhibition sword duel, debuting her Fontaine-inspired **Springbloom Missive** gown.
  - **v4.3 — *Roses and Muskets* (Fontinalia Film Festival):** Travels abroad to Fontaine alongside Ayato, Chiori, Chevreuse, and Furina to star in a film — marking her growth beyond Inazuma's borders.
  - **Imaginarium Theater — *Envisaged Echoes*:** Receives her dedicated high-difficulty Echo challenge, **"Frostflake Heron"**, unlocking a drifting frost-blossom cosmetic trail.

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

### 3.4 Fashion, Design & Musical Motifs

1. **Flawless Radiance (莹辉流华 — default outfit, Inazuma formal samurai-kimono)**
   - **Silhouette & elements:** Wide-sleeved kimono, *andon hakama*-style pleated skirt, light armor plates at waist and chest, large back bow, *tabi*, and a folding-fan (*sensu*) accessory (as noted in her Friendship Namecard, she favors dance and tea fans).
   - **Hair & signature features:** Silver-blue hair with straight bangs, a *hime cut* with tied side locks, a high ponytail, gray-blue eyes, and a small mole under her left eye.
   - **Visual motifs:** Cherry blossoms, the official **Kamisato Clan Crest (*Inazuma: Kamisato Crest*)** — a vertical double-lined pointed hexagonal *kamon* frame with 6 diamond-tipped vertices enclosing a minimalist symmetrical 5-petal Japanese camellia (*tsubaki*) with a ribbed stamen center (seen on Ayaka's chestplate, Kamisato Estate, Komore Teahouse, and pressed atop *Snow on the Hearth*) — plus white heron (*shirasagi*) plumes, traditional waves, and six-pointed snowflake crystals.
2. **Springbloom Missive (花时来信 — alternate outfit, Version 3.4, Fontaine-inspired)**
   - **Concept:** A travel dress inspired by Fontaine noble gowns from a light-novel illustration, worn during the *Warrior's Spirit* exhibition.
   - **Silhouette & elements:** Classic European/Fontaine gown with a flared skirt (*pannier*), waistcoat, khaki French straw hat with tiny flowers, braided-circle hairstyle, cherry-blossom gradient pink ribbons, white socks, and retro brown lace-up heeled shoes.
   - **Hanakotoba (flower language) symbolism:**
     - *Pansy:* "Please long for me."
     - *Lavender:* "I have been waiting for you."
     - *Red & white roses:* Deep affection and sincerity of heart.
     - *Sakura:* A place to leave thoughts and memories.
     - *Camellia (tsubaki):* Unassuming gentleness.
3. **Musical & Atmospheric Identity (for editorial storytelling on `/about/` and `/gallery/`):**
   - Signature OST compositions by **Yu-Peng Chen & HOYO-MiX** (*"Camellia in Winter Snow"*, *"Tsubaki in Thawing Snow"*, *"Dance of Heron"* / Chinju Forest dance theme) blend traditional Inazuman *koto*, *shakuhachi*, and delicate strings — mirroring the dual poise and quiet vulnerability that our visual typography and spacing aim to evoke.

### 3.5 Combat Kit & Build

| Category | Name (EN / Official CN) | Mechanic Summary |
| :--- | :--- | :--- |
| **Normal Attack** | *Kamisato Art: Kabuki* (神里流·倾) | Up to 5 rapid sword slashes; *Charged Attack* releases a burst of sword-ki that penetrates enemies. |
| **Elemental Skill** | *Kamisato Art: Hyouka* (神里流·冰华) | Summons blooming ice, launching nearby enemies and dealing AoE Cryo DMG (10 s cooldown). |
| **Alternate Sprint** | *Kamisato Art: Senho* (神里流·霰步) | Transforms into swift frost mist that can glide over water; on reappearance applies Cryo and infuses her sword with Cryo. |
| **Elemental Burst** | *Kamisato Art: Soumetsu* (神里流·霜灭) | Releases the advancing blizzard *Frostflake Seki no To*, slashing enemies repeatedly before detonating (20 s cooldown, 80 Energy). |
| **Passive 1** | *Amatsumi Kunitsumi Sanctification* (天罪国罪镇词) | After using *Hyouka*, Normal & Charged Attack DMG is increased by 30% for 6 s. |
| **Passive 2** | *Kanten Senmyou Blessing* (寒天宣命祝词) | If the Cryo from the end of *Senho* hits an enemy, restores 10 Stamina and grants +18% Cryo DMG Bonus for 10 s. |
| **Passive 3** | *Fruits of Shinsa* (鉴查心得) | 10% chance to obtain double results when crafting Sword Ascension Materials. |

**Constellations (*Grus Nivis* · 雪鹤座):**
- **C1 — Snowswept Sakura (霜杀墨染樱):** Cryo Normal/Charged Attacks have a 50% chance to reduce *Hyouka*'s cooldown by 0.3 s.
- **C2 — Blizzard Blade Seki no To (三重雪关扉):** *Soumetsu* releases 2 additional smaller snowstorms (each 20% of the main storm's DMG).
- **C3 — Frostbloom Kamifubuki (花白锦画纸吹雪):** *Soumetsu* level +3.
- **C4 — Ebb and Flow (盈缺流返):** Enemies hit by *Soumetsu* have their DEF reduced by 30% for 6 s.
- **C5 — Blossom Cloud Irutsuki (花云钟入月):** *Hyouka* level +3.
- **C6 — Dance of Suigetsu (间水月):** Every 10 s, gains the *Usurahi Butou* buff, increasing Charged Attack DMG by 298%.

**Quick build guide (updated for 2025–2026 Freeze meta):**
- **Best weapons:** *Mistsplitter Reforged* (5★ signature); 5★ alternatives *Uraku Misugiri* / *Haran Geppaku Futsu* / *Primordial Jade Cutter*; F2P 4★ *Amenoma Kageuchi* (Inazuma craftable, eases ER needs) or *Finale of the Deep*.
- **Artifacts:** *4pc Blizzard Strayer* (classic & modern Freeze benchmark) or *4pc Marechaussee Hunter* (when paired with Furina against unfreezable bosses).
- **Stat priority:** Sands ATK% · Goblet Cryo DMG Bonus · Circlet CRIT DMG (or ATK% if CRIT is overcapped); substats: Energy Recharge (120–140%) → CRIT DMG → ATK% → CRIT Rate (~35–45% target with *Blizzard Strayer* + Cryo Resonance).
- **Signature Team Archetypes:**
  - **Modern Escoffier–Furina Freeze (2025–2026 peak):** Ayaka · Escoffier (off-field Cryo sub-DPS, RES shred & team healing) · Furina (Hydro sub-DPS & DMG% buffer) · Shenhe (Cryo Quill buffer).
  - **Classic Inazuma/Liyue Freeze:** Ayaka · Shenhe · Kaedehara Kazuha · Sangonomiya Kokomi.
- **Cosmetic Mastery:** *Envisaged Echoes — Frostflake Heron* (Imaginarium Theater Echo challenge) grants a permanent ice-and-petal sprint trail.

### 3.6 Iconic Quotes & Official Media

**Quotes for the hero, seasonal banner, and `/quotes`:**
- *"A blade embraces its duty as a jeweler cherishes their gems."* (most iconic idle line)
- *"Feathers fleeting wet / the white heron treads water / a sight without flaw."* (poem in the *Kamisato Art: Senho* description)
- *"Clouds shroud the moonlit night. Longing descends like a fog, filling the one detained with wanderlust."* (*Kamisato Art: Hyouka* description)
- *"The blizzard veils the heron's thoughts, pity heavy in its heart."* (*Kamisato Art: Soumetsu* description)
- **When It Snows (powers the Christmas / Winter Snow Mode banner!):**
  - **EN:** *"The world's once-silver-covered snow thaws to expose the fruit's glimmer on frost-covered limbs. How picturesque! The only thing missing from this scene is some tea."*
  - **ZH:** 「雪霁银妆素，桔高映琼枝。」嗯…美景当前，只差一壶茶与之相衬呢。
  - **JP (*Man'yōshū* waka by Ōtomo no Yakamochi):** 「この雪の消残る時にいざ行かな山橘の実の照るも見む」…美しい景色には、やはりお茶が欲しいですね。

**Official videos (video shelf on `/gallery`):**
- Character Teaser: *"Kamisato Ayaka: The Homeward Heron"*
- Character Demo: *"Kamisato Ayaka: Camellia in Winter Snow"*
- Short Trailer: *"Tsubaki in Thawing Snow"*
- Collected Miscellany: *"Kamisato Ayaka: Frostflake Heron"*
- Outfit Teaser: *"Teyvat Style – Flowers Between Pages"* (*Springbloom Missive*)

> During implementation, resolve each video's YouTube ID once and store it in `src/data/videos.ts`, using a locally cached thumbnail in `src/assets/images/thumbs/` instead of hotlinking `i.ytimg.com`.

### 3.7 Terminology Glossary (EN / ID / ZH)

Verified against official in-game Chinese localization and used consistently by the i18n layer. The ID column preserves official skill and title names on first mention with natural Indonesian glosses.

| EN | ID (working) | ZH (verified official) |
| :--- | :--- | :--- |
| Kamisato Ayaka | Kamisato Ayaka | 神里绫华 |
| Frostflake Heron | Frostflake Heron | 白鹭霜华 |
| Shirasagi Himegimi | Shirasagi Himegimi (Putri Bangau Putih) | 白鹭公主 |
| Inazuma | Inazuma | 稻妻 |
| Yashiro Commission | Yashiro Commission (Komisi Yashiro) | 社奉行 |
| Kamisato Clan | Klan Kamisato | 神里家 |
| Kamisato Art | Seni Kamisato (Kamisato Art) | 神里流 |
| Cryo | Cryo | 冰 |
| Vision | Vision | 神之眼 |
| Constellation *Grus Nivis* | Konstelasi *Grus Nivis* | 雪鹤座 |
| Flawless Radiance | Flawless Radiance | 莹辉流华 |
| Springbloom Missive | Springbloom Missive | 花时来信 |
| Snow on the Hearth | Snow on the Hearth | 红炉一点雪 |
| Kamisato Ayaka: Folding Fan | Kamisato Ayaka: Folding Fan | 神里绫华·寒扇 |
| Talents (*Kabuki / Hyouka / Senho / Soumetsu*) | Keep EN names with ID gloss | 神里流·倾 / 冰华 / 霰步 / 霜灭 |
| Passives (P1 / P2 / P3) | Keep EN names with ID gloss | 天罪国罪镇词 / 寒天宣命祝词 / 鉴查心得 |
| Constellations (C1–C6) | Keep EN names with ID gloss | 霜杀墨染樱 / 三重雪关扉 / 花白锦画纸吹雪 / 盈缺流返 / 花云钟入月 / 间水月 |
| Character sheet | Lembar karakter | 角色设定图 |
| Copy HEX | Salin HEX | 复制 HEX |

---

## 4. Design System & Visual Identity

### 4.1 Aesthetic Concept: *"Frostflake Editorial"*

A modern Japanese art magazine blended with soft ice crystal and cherry petals. Avoid crowded wiki tables and ads: generous whitespace, thin gold/silver accent rules, frosted-glass cards, editorial type scale.

### 4.2 Dual Theme Switcher & Signature Dark Mode

`[data-theme="radiance"]` (default) and `[data-theme="springbloom"]` paired with `[data-mode="light"]` (default) and `[data-mode="dark"]` on `<html>`, set before first paint from `localStorage` (`ayaka.theme` and `ayaka.mode`), toggled in the navbar and footer. Instead of generic gray-black, Dark Mode preserves Ayaka's identity via **Moonlit Chinju Indigo** (`#0B1424`) for *Flawless Radiance* and **Fontaine Twilight Plum-Charcoal** (`#17121C`) for *Springbloom Missive*.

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

- **Ambient canvas particles (2D):** light snowflakes and cherry petals drifting in the Hero (switching to layered Christmas/Winter snowfall in Winter Snow mode, §4.6); must honor `prefers-reduced-motion` and offer a *Pause effects* toggle; choice persisted in `localStorage` (`ayaka.fx`). Pause when the tab is hidden and when the canvas leaves the viewport (`IntersectionObserver`), cap DPR at 2, and keep particle count modest (≤ 40 desktop / ≤ 18 mobile, or up to 55 soft snow bokeh + crystals on desktop in Winter Snow mode).
- **Senho frost ripple:** soft ice-crystal hairline shimmer radiating from the pointer edge on hover for primary buttons and gallery cards (CSS radial gradient with lightweight pointer coordinates).
- **Folding-fan (*sensu*) reveal:** arc-wipe transition when opening outfit detail dialogs or switching between *Flawless Radiance* and *Springbloom Missive* tabs (disabled under `prefers-reduced-motion`).
- **Scroll reveal:** CSS-only `animation-timeline: view()` enhancement where supported, with a no-animation fallback.

### 4.5 Signature Ayaka Craft & Bespoke Visual Assets

To make `ayaka.id` feel unmistakably like **Kamisato Ayaka's own sanctuary** rather than a generic anime template, the design combines custom editorial craft with an original suite of bespoke illustrations generated via **Nano Banana** and precision hand-authored inline SVGs:

**Editorial Signature Primitives (CSS + Inline SVG)**
- **Vertical *Tategaki* Marginalia:** Vertical Japanese typography (`writing-mode: vertical-rl`) reading `神里綾華 · 白鷺の姫君 · 雪鹤座` anchored along the hero margin and major section rails, echoing traditional Japanese art monographs and *kakejiku* hanging scrolls.
- **Kamisato *Kamon* & *Sensu* Dividers:** Custom lightweight inline SVGs (`< 2 KB` each) for the folding-fan section divider and low-opacity Kamisato camellia-crest watermarks behind glass cards.
- **Vermilion *Hanko* Seal Stamp:** Subtle traditional red-vermilion seal (`白鷺` / `神里`) accenting quote blocks, the *Snow on the Hearth* feature card, and the downloadable *Ema* wish plaque.
- **Moonlight Over Chinju Forest Contrast Band:** A dedicated dark-indigo editorial band (`--chinju-bg: #0F1A2E`, `--chinju-text: #EBF3FA`, pale moonlit ice accents and subtle firefly glow) spotlighting her Story Quest dance in Chinju Forest — providing dramatic breathing room against the airy ice-washi pages.

**Bespoke Nano Banana Custom Asset Suite (`src/assets/images/custom/`)**

All 7 original illustrations are stored directly in `src/assets/images/custom/` (single canonical copy, zero duplicates) with zero text/watermarks, and `astro:assets` (Sharp) outputs optimized AVIF/WebP variants within §8.1 budgets.

| Master File (`src/assets/images/custom/`) | Dimensions | Target Route & Placement | Purpose |
| :--- | :--- | :--- | :--- |
| [ayaka-portrait-radiance.jpg](../../src/assets/images/custom/ayaka-portrait-radiance.jpg) | `864 × 1152` (3:4) | `/` Hero Portrait (Radiance), `/about/` Profile Card, `/style/` Radiance tab, `/gallery/` | Faithful editorial portrait of Kamisato Ayaka in *Flawless Radiance* with hexagonal Kamisato chestplate crest and open *sensu* fan beneath snow-dusted sakura. |
| [ayaka-portrait-springbloom.jpg](../../src/assets/images/custom/ayaka-portrait-springbloom.jpg) | `864 × 1152` (3:4) | `/` Hero Portrait (Springbloom live swap), `/style/` Springbloom tab, `/gallery/` | Faithful editorial portrait of Kamisato Ayaka in *Springbloom Missive* with floral straw hat and sky-blue folding fan on a sunlit terrace. |
| [ayaka-chibi-mascot.jpg](../../src/assets/images/custom/ayaka-chibi-mascot.jpg) | `1024 × 1024` (1:1) | `/` Birthday Countdown badge, `/gallery/` | Sticker-style Chibi Kamisato Ayaka holding warm tea beside *Snow on the Hearth* sakura mochi. |
| [hero-sanctuary-backdrop.jpg](../../src/assets/images/custom/hero-sanctuary-backdrop.jpg) | `1344 × 756` (16:9) | `/` Home Hero backdrop (+ OG art base) | Original moonlit Chinju-inspired winter pond with snow-dusted weeping sakura, glowing blue flora, and uncluttered left-center negative space for editorial typography. |
| [winter-hearth-christmas.jpg](../../src/assets/images/custom/winter-hearth-christmas.jpg) | `1344 × 756` (16:9) | `/` Seasonal Winter Hearth Banner & `/gallery/` | Cozy Christmas/Winter *engawa* veranda overlooking snowy camellias with warm lantern, teacup, *Snow on the Hearth* sakura mochi, frosted pine/red berries (*yamatachibana*), and silver-blue *sensu* fan. |
| [kamisato-frost-crest.jpg](../../src/assets/images/custom/kamisato-frost-crest.jpg) | `1024 × 1024` (1:1) | `/about/` Clan Crest showcase, `/style/` Motif Study, subtle emblem cards & inline SVG reference | Faithful embossed antique-gold rendering of the authentic Kamisato Clan Crest (double-lined vertical hexagon with 6 diamond vertices enclosing the minimalist 5-petal *tsubaki* blossom and ribbed stamen center) with whisper-light Cryo frost luminescence on textured ice-washi paper. |
| [springbloom-botanical-plate.jpg](../../src/assets/images/custom/springbloom-botanical-plate.jpg) | `864 × 1152` (3:4) | `/style/` *Hanakotoba* Breakdown & *Springbloom Missive* showcase | Vintage Fontaine-meets-Inazuma botanical watercolor study of all five *Springbloom Missive* flowers (pansy, lavender, red & white roses, sakura, camellia) with khaki straw hat and silk fan. |

### 4.6 Christmas & Winter Snow Mode (*"When It Snows"*)

Because snow is central to Ayaka's Cryo identity—and to celebrate the Christmas / Winter Holiday season whenever visitors arrive during the holidays—`ayaka.id` includes a tasteful, Ayaka-authentic **Christmas & Winter Snow Mode** (`[data-season="winter"]` on `<html>`):

- **Activation & Override Rules (no flash before paint):**
  1. **Manual preference:** `localStorage` key `ayaka.season` (`"winter"` or `"default"`), toggled anytime via a compact snowflake pill in the navbar (and footer).
  2. **URL preview override:** `?season=christmas` (or `?season=winter`) forces Winter Snow Mode on for testing/sharing; `?season=default` forces it off.
  3. **Automatic Christmas Holiday Window:** When no manual override is set, an inline `<head>` boot script activates `data-season="winter"` automatically from **December 15 through January 7** (visitor's local clock — covering Christmas Eve/Day and New Year). Outside that window, the site defaults to its normal Frostflake/Sakura ambiance, while keeping the manual Snow Toggle available year-round.
- **Visual & Interactive Behavior (Refined, Never Tacky):**
  - **Multi-depth 2D Snowfall (`SakuraFrostCanvas` Winter preset):** Replaces mixed petals with layered drifting snowflakes (soft bokeh background flakes, crisp six-pointed Cryo crystals, occasional crimson winter *tsubaki* petals, gentle sinusoidal wind sway, and a subtle frosted snow-shimmer along the bottom hero edge).
  - **Frost-Rimmed Eaves & *Snow on the Hearth* Warm Trim:** Adds a delicate frosted-ice crystal hairline along the sticky navbar bottom border and switches highlight trim accents toward warm hearth gold (`--trim-winter: #D8A25E`, inspired by *Snow on the Hearth* / `红炉一点雪` and Christmas candlelight) while preserving ≥ 4.5:1 contrast in both *Flawless Radiance* and *Springbloom Missive*.
  - **Seasonal *"When It Snows"* Banner on Home:** Reveals an editorial winter card featuring `winter-hearth-christmas.jpg` alongside Ayaka's verified **"When It Snows"** voice-over in EN / ID / ZH and the original Japanese *Man'yōshū* verse (§3.6), plus a subtle holiday badge adapting automatically on **Dec 24–26** (*Merry Christmas from the Kamisato Estate*) and **Dec 31–Jan 2** (*Happy New Year in the Falling Snow*).
- **Accessibility & Performance Guardrails:** Under `prefers-reduced-motion: reduce`, snowfall freezes into a static crystalline frost frame (zero canvas animation) while retaining the winter palette and seasonal banner; clicking *Pause effects* stops snow immediately; total incremental JS + CSS cost stays ≤ 1.5 KB gzip.

---

## 5. Pages & Feature Specs

Routes below are the English ones; every route is duplicated under `/id/…` and `/zh/…`. Navbar order: **Home · About · Style · Gallery · Combat** (+ *Quotes* if built), then `EN · ID · 中文`, then the theme toggle. `/model/` is **not** in the Phase 1 nav.

### 5.1 `/` — Home (*Shirasagi Sanctuary*)

1. **Hero (full viewport):** layered sanctuary composition backed by our original Nano Banana `hero-sanctuary-backdrop.jpg` (AVIF/WebP via `<Picture>`, art-directed desktop/mobile crop, compatible with an optional official Ayaka foreground render), large `Kamisato Ayaka` editorial title, vertical *tategaki* sub-text `神里綾華 · 白鷺の姫君`, vermilion *hanko* stamp accent, one iconic quote, CTAs *"Meet Ayaka"* → `/about/` and *"View Gallery"* → `/gallery/`. The 2D particle / snowfall canvas sits gently over the backdrop at controlled opacity.
2. **Seasonal *"When It Snows"* Winter Hearth Banner (Christmas / Winter Mode):** rendered cleanly when `data-season="winter"` is active (auto Dec 15 – Jan 7 or toggled via the Snow pill), showcasing `winter-hearth-christmas.jpg`, Ayaka's *Man'yōshū* snow quote, and a quick button to toggle snowfall on/off.
3. **Theme Preview Strip:** side-by-side mini preview of *Flawless Radiance ↔ Springbloom Missive* separated by an inline SVG *sensu* fan divider; clicking the inactive half switches the theme.
4. **Bento Highlights:** four cards → *About*, *Style & Wardrobe*, *Gallery*, *Combat & Quotes*, each with an optimized thumbnail and subtle *Senho* hover frost shimmer.
5. **Moonlight Over Chinju Forest Feature Band:** a serene dark-indigo editorial highlight band (`#0F1A2E`) celebrating her moonlit Story Quest dance with poetic linework and a CTA to read the full story in `/about/`.
6. **Birthday Countdown Widget:** live countdown (days/hours/minutes/seconds) to the next **September 28 00:00** in the visitor's local timezone; on the day itself it shows the special birthday message instead of zeros. Rendered server-side with a static placeholder (`—`) and hydrated by a tiny inline script; no layout shift.
7. **Frostflake *Omikuji* Quote Slip:** upgraded interactive quote block styled like an Inazuma shrine fortune slip with a *"Draw a Slip"* button that cycles/draws from Ayaka's verified quotes, poems, and fan-etiquette lore (with JP/ZH/EN display and copy button); respects reduced-motion and renders a default quote cleanly without JS.

**Acceptance:** content complete without JS; CLS < 0.05; hero LCP image preloaded with `fetchpriority="high"`; theme and seasonal snow attributes resolve before first paint.

### 5.2 `/about/` — About Ayaka (*Profile, Lore & Likes*)

1. **Character Profile Card:** biodata table (§3.1 including Friendship Namecard & *Envisaged Echoes*), Cryo Vision badge, *Grus Nivis* (`雪鹤座`) constellation, bespoke `kamisato-frost-crest.jpg` medallion frame, and 4 voice actors.
2. **Story & Personality Narrative:** Kamisato Clan lore (*Kamisato Kayo* / "Tsubaki"), *Shirasagi Himegimi* vs. ordinary girl, *Grus Nivis* Story Quest highlight (Amakane Island festival, White Heron Hairpin, Chinju Forest dance) as an editorial two-column layout.
3. **Chronicle Timeline (2020–2026):** clean vertical editorial timeline tracing *Closed Beta ("Waiting for Ayaka")* → *v2.0 Inazuma* → *v2.6 Irodori Festival* → *v3.4 Warrior's Spirit* → *v4.3 Roses and Muskets (Fontaine)* → *Envisaged Echoes*.
4. **Likes, Hobbies & Trivia Grid:** bento cards for *Ikebana*, *Tea Ceremony*, *Light Novels*, *Snow on the Hearth* (with vermilion *hanko* accent), *Folding Fan etiquette*, *Greasy food (dislike)*, and the *6× Alice refusal* story.
5. **Character Relationships:** four cards (Kamisato Ayato, Thoma, Yoimiya, Traveler) with a short line each and an SVG crest/frame; no external images required.
6. **Amakane Festival *Ema* Wish Plaque (client-side keepsake):** inspired by the prayer board in *Grus Nivis Act I*, visitors can write a short personal wish on a styled wooden *ema* plaque stamped with the Kamisato *tsubaki* crest, keep it locally in `localStorage`, and export a crisp 2D PNG keepsake card via `<canvas>` (zero backend; progressive enhancement — graceful static display without JS).
7. **Glossary Tooltip:** first mention of *Shirasagi Himegimi*, *Yashiro Commission*, *Grus Nivis*, and *Tsubaki* carries a `<abbr>`/popover definition in the current locale.

**Acceptance:** all facts match §3 exactly; no untranslated leftovers in ID/ZH; semantic headings (`h1` once, `h2` per section); *Ema* export works offline without network requests.

### 5.3 `/style/` — Style & Wardrobe

1. **Interactive Outfit Showcase:** tab toggle **Flawless Radiance** (`莹辉流华`) vs **Springbloom Missive** (`花时来信`) (real buttons with `role="tab"`/`aria-selected`, works with `Left`/`Right` keys) enhanced with a *sensu* folding-fan arc reveal, each with a large image, silhouette notes, and design inspiration.
2. **Design Motifs & *Hanakotoba* Botanical Study:** pairs our original Nano Banana `springbloom-botanical-plate.jpg` with the 5 *Springbloom Missive* flowers and their meanings (§3.4), alongside `kamisato-frost-crest.jpg` and silhouette motifs (dance/tea folding fan, back bow, *hime cut*, khaki French hat).
3. **Ayaka Color Palette Swatches:** two rows (one per outfit) of clickable swatches; each copies its HEX via `navigator.clipboard.writeText` with an accessible "Copied" live-region announcement and a fallback for non-secure contexts. No JS → the HEX is still selectable text.

**Acceptance:** tabs reachable and operable by keyboard; copy works on `https://ayaka.id`; swatch labels include the color name + HEX.

### 5.4 `/gallery/` — Gallery & Asset Library

1. **Filter bar:** *All*, *Original Sanctuary Art* (showcasing our 4 bespoke Nano Banana illustrations), *Official Art*, *Springbloom Missive*, *Birthday Art*, *Namecards*, *Character Sheets*, *Icons & Kit*, *Chibi & Stickers*, *In-Game Screenshots*. Filtering is progressive: links/buttons with `aria-pressed`, hidden items via `hidden`, no layout jump; URL hash optional (`#springbloom`, `#original`) for shareable filters.
2. **Masonry grid:** CSS multi-column masonry (`columns` + `break-inside: avoid`) with responsive column counts (1 / 2 / 3 / 4); every item is a `<button>` (or `<a>`) with an accessible name; images are `<Picture>` WebP with intrinsic `width`/`height`, `loading="lazy"`, `decoding="async"`, and a blurred LQIP or solid-token placeholder; the first 4–6 items are eager.
3. **Lightbox (`<dialog>`):** full-resolution image, caption, release year/event, credit + source link, prev/next buttons, counter (`3 / 24`), keyboard `Esc` / `←` / `→`, focus returns to the triggering thumbnail, background `inert`.
4. **Official Video Shelf (Cinematic Theater Mode):** five click-to-load official video cards (local poster + play badge + title — including *Teyvat Style – Flowers Between Pages*). Clicking any card opens a wide dark-backdrop **Theater Mode `<dialog>`** (matching the photo lightbox UX with prev/next navigation, YouTube link, and immediate iframe unmount on close); zero third-party request before click.

**Acceptance:** lightbox fully keyboard-operable; no horizontal scroll at 320 px; filter + lightbox work with 40+ items without jank; all assets credited.

### 5.5 `/combat/` — Combat & Build

1. **Talents** tab: Normal Attack, Elemental Skill, Alternate Sprint (*Senho*), Elemental Burst, 3 Passives — each with icon, EN/CN name, and the official poetic description.
2. **Constellations (C1–C6)** tab: icon, EN/CN name, concise effect.
3. **Recommended Build & Teams** tab: weapons (*Mistsplitter Reforged* / *Uraku Misugiri* / *Haran Geppaku Futsu* / *Primordial Jade Cutter* / *Amenoma Kageuchi* / *Finale of the Deep*), artifact sets (*Blizzard Strayer* / *Marechaussee Hunter*), stat priority, both **Modern Escoffier–Furina Freeze** and **Classic Freeze** team comps, plus an *Envisaged Echoes: Frostflake Heron* cosmetic mastery callout.

**Acceptance:** tabs keyboard-operable; content readable in a single column at mobile; icons have text labels (no icon-only meaning).

### 5.6 `/quotes/` — Quotes *(optional in Phase 1, can slip to Phase 2 pre-work)*

- Filterable by *Combat*, *Idle*, *Lore*, *Seasonal / Weather* (featuring *When It Snows*), *Birthday*; each quote in the current locale plus the Japanese and Chinese originals where applicable; copy-quote button and *Omikuji* random draw.
- If skipped, the quotes still appear on Home (*Omikuji* slip + seasonal banner) and in `/about/`.

### 5.7 Global shell

- **Navbar:** sticky, translucent (`backdrop-blur`), custom inline SVG Kamisato crest + `ayaka.id`, page links (current page `aria-current="page"`), `EN · ID · 中文` switcher, **Winter Snow toggle** (snowflake icon pill with `aria-pressed`), theme toggle (*Radiance / Springbloom*), mobile hamburger (`<dialog>` or `<details>` based menu). Gains a delicate frosted-ice border eaves accent when `data-season="winter"` is active.
- **Footer:** non-affiliation disclaimer (§9), links to About/Style/Gallery/Combat, source repo link, "Built with Astro" note, legal/contact modal trigger, language + theme + seasonal snow switchers repeated.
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
  category: 'original' | 'official' | 'springbloom' | 'birthday' | 'namecard' | 'sheet' | 'icon' | 'chibi' | 'screenshot';
  src: string;                 // import key from src/assets/images/… (see §7.4)
  width: number; height: number;
  caption: Localized;
  releaseYear?: string;
  sourceLabel: string;
  sourceUrl?: string;
}

export interface VideoItem {
  id: string;                  // YouTube video id
  title: Localized;
  kind: 'teaser' | 'demo' | 'trailer' | 'miscellany' | 'outfit';
  thumb: string;               // local thumbnail in src/assets/images/thumbs/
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
│   │   │   ├── custom/                      # bespoke Nano Banana art (single canonical copy)
│   │   │   ├── hero/                        # optional official foreground art / mobile crops
│   │   │   ├── outfits/                     # radiance/, springbloom/
│   │   │   ├── gallery/                     # gallery sources (webp)
│   │   │   └── thumbs/                      # local YouTube thumbnails
│   │   └── fonts/                           # optional font sources
│   ├── layouts/BaseLayout.astro             # html lang, canonical, hreflang, meta, theme/season/lang boot
│   ├── components/
│   │   ├── layout/      Navbar · Footer · LanguageSwitcher · ThemeToggle · SeasonToggle · LegalDialog
│   │   ├── effects/     SakuraFrostCanvas (2D — standard + Christmas winter snowfall preset)
│   │   ├── home/        HeroSection · WinterHearthBanner · ThemePreviewStrip · BentoHighlights · ChinjuMoonlightBand · BirthdayCountdown · OmikujiSlip
│   │   ├── about/       ProfileCard · ChronicleTimeline · TriviaGrid · RelationshipGrid · EmaWishPlaque
│   │   ├── style/       OutfitTabs · HanakotobaList · PaletteSwatches
│   │   ├── gallery/     GalleryGrid · LightboxDialog · VideoShelf
│   │   ├── combat/      TalentTabs · ConstellationList · BuildGuide
│   │   └── ui/          GlassCard · SectionHeader · SensuDivider · HankoStamp · QuoteBlock · SeoHead
│   ├── scripts/         particles.ts · season.ts · countdown.ts · omikuji.ts · ema-plaque.ts · tabs.ts · lightbox.ts · copy-hex.ts · lang.ts
│   ├── data/            profile · timeline · trivia · outfits · combat · quotes · gallery · videos · site
│   ├── i18n/            en.ts · id.ts · zh.ts · index.ts · paths.ts
│   ├── pages/
│   │   ├── index.astro · about.astro · style.astro · gallery.astro · combat.astro · quotes.astro · 404.astro
│   │   └── [lang]/      index.astro · about.astro · style.astro · gallery.astro · combat.astro · quotes.astro
│   └── styles/          tokens.css · global.css · themes.css · winter-season.css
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

- Master custom illustrations generated via Nano Banana live directly in `src/assets/images/custom/` (single source of truth, no duplicate copies) so Sharp transcodes them into optimized AVIF/WebP variants well within §8.1 rendered budgets.
- Put additional optimized WebP sources in `src/assets/images/…`; import them and render with `<Picture formats={['avif','webp']}>` only where the AVIF gain matters (hero backdrop, winter hearth banner, large outfit art), otherwise `<Image format="webp">`.
- Always pass `alt` from a localized field, `widths`, `sizes`, and (for LCP) `loading="eager"` + `fetchpriority="high"`. Everything below the fold stays lazy.
- Gallery lightbox "full" image = largest generated variant (`widths` up to 1600 px), not the raw original.

---

## 8. Quality Gates

### 8.1 Performance, SEO & accessibility budgets

| Budget | Target |
| :--- | :--- |
| JS on content pages | ≤ 18 KB gzip total of first-party progressive scripts (particles/snow + season + countdown + *Omikuji* + UI; *Ema* canvas script loaded only on `/about/`) |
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
- [ ] Theme toggle & Christmas/Winter Snow mode: switches instantly, persists after reload, no flash on load, applies to every page; auto-activates on mocked Dec 25 / Jan 1 dates and stays off on mocked Jul 1 unless toggled or `?season=christmas` is set; under `prefers-reduced-motion`, snowfall freezes to static frost styling.
- [ ] Language switcher: stays on the same page in the target language; `html lang`, `hreflang`, `canonical`, `og:locale` all correct on all 3 × N pages.
- [ ] All EN keys exist in ID and ZH (no fallback warnings in build output); verified glossary terms match §3.7.
- [ ] Gallery: filter (including *Original Sanctuary Art*), lightbox (mouse + keyboard + focus return + `Esc`), 5 video facades load iframe only on click.
- [ ] Interactive signature widgets: *Omikuji* quote draw works with keyboard & copy; Amakane *Ema* wish plaque exports a clean 2D PNG offline on `/about/`.
- [ ] Birthday countdown correct across timezones (test with a mocked date of Sep 27 23:59 and Sep 28 00:01).
- [ ] `dist/CNAME` exists and contains `ayaka.id`; HTTPS enforced; `http://` → `https://` redirect works on the domain.
- [ ] Build produces zero TypeScript errors and zero missing-key warnings.

### 8.3 Legal gate

- Footer disclaimer present on every page in all 3 locales (§9).
- Credits/sources for every gallery item; no hotlinked third-party images; YouTube only via click-to-load facade.
- No 3D assets, no extracted game model files in this phase.

---

## 9. Asset Sourcing & Legal

1. **Original bespoke sanctuary art (owned by this project):** 7 custom editorial illustrations created via Nano Banana in `src/assets/images/custom/` (`ayaka-portrait-radiance.jpg`, `ayaka-portrait-springbloom.jpg`, `ayaka-chibi-mascot.jpg`, `hero-sanctuary-backdrop.jpg`, `winter-hearth-christmas.jpg`, `kamisato-frost-crest.jpg`, `springbloom-botanical-plate.jpg`) plus hand-authored inline SVGs (*Kamisato kamon*, *Grus Nivis* constellation, *sensu* fan dividers, *hanko* stamps). These give `ayaka.id` its own distinctive visual identity even with zero third-party image dependencies.
2. **Official assets (safe for a non-commercial fan site):** splash/wish art, character card, birthday art (2021–2026), *Springbloom Missive* showcase, official chibi/stickers, namecards, character sheets, talent/constellation icons, in-game screenshots (Chinju Forest / Kamisato Estate). References: [HoYoWiki — Kamisato Ayaka](https://wiki.hoyolab.com/pc/genshin/entry/32?lang=en-us), official Genshin Impact site and YouTube channel.
3. **Fanart (optional):** written permission from the illustrator; credit + profile link in the lightbox caption.
4. **No third-party fan-site assets:** do not copy or hotlink images from `skowt.cc` or similar sites.
5. **Takedown readiness:** assets live under `src/assets/images/` and `public/` so any file can be removed quickly; keep `hello@ayaka.id` (or equivalent) in the legal modal for rights holders.
6. **Required footer disclaimer (all locales):**
   > *"ayaka.id is an independent, non-commercial fan website and is not affiliated with, endorsed by, or sponsored by Cognosphere Pte. Ltd. / HoYoverse. Genshin Impact and all related assets, characters, and trademarks are the property of Cognosphere Pte. Ltd."*
   Provide the ID and ZH translations in `src/i18n/` (legal text must be reviewed for tone; it is not marketing copy).

---

## 10. Build Order, Definition of Done & Master Prompt

### 10.1 Build order

1. **1.1 Repo, hosting & custom assets** — create `akbaryahya/ayaka.id`; Astro + TS; `astro.config.mjs` (site, i18n, sitemap); `public/CNAME`; store bespoke Nano Banana assets directly in `src/assets/images/custom/`; deploy workflow; DNS + Enforce HTTPS; verify a "hello" deploy at `https://ayaka.id`.
2. **1.2 Shell, design system & Christmas Snow layer** — tokens for both themes + `winter-season.css` (`[data-season="winter"]`), `BaseLayout` (meta/hreflang/canonical/theme+season+lang boot), Navbar, Footer, ThemeToggle, SeasonToggle, inline SVG *Kamon*/*Sensu*/*Hanko* primitives, LegalDialog, 404.
3. **1.3 i18n foundation** — `src/i18n/{en,id,zh}.ts`, `Dictionary` type, `t()`, `localizedPath()`, `getAlternates()`; `src/data/*` with all verified EN/ID/ZH content from §3 (including verified CN glossary & *When It Snows* quote).
4. **1.4 Home** — custom sanctuary hero (`hero-sanctuary-backdrop.jpg`), 2D particles with Christmas snowfall preset, *Winter Hearth* seasonal banner (`winter-hearth-christmas.jpg`), theme preview strip, bento highlights, *Chinju Forest Moonlight* band, birthday countdown, *Frostflake Omikuji* quote slip.
5. **1.5 About + Style** — profile with `kamisato-frost-crest.jpg`, 2020–2026 chronicle timeline, lore, trivia grid, relationships, client-side Amakane *Ema* wish plaque PNG export; outfit tabs with *sensu* reveal, *Hanakotoba* breakdown with `springbloom-botanical-plate.jpg`, palette copy-HEX.
6. **1.6 Gallery + Combat** — filters (including *Original Sanctuary Art*), masonry, lightbox dialog, 5-video shelf; talents/constellations/2025–2026 Freeze build tabs + *Envisaged Echoes* callout; (optional Quotes page).
7. **1.7 Translations** — ID + ZH dictionaries and data, verified glossary QA (§3.7), `hreflang`/sitemap audit, localized OG images.
8. **1.8 Polish & audit** — Lighthouse run, a11y pass, Christmas Snow date-mock & reduced-motion pass, image weight pass, legal gate, real official art assets added alongside custom art.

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
1. Scaffold the Astro project with the structure in §7.2, configure site/i18n/sitemap in astro.config.mjs, add public/CNAME and .github/workflows/deploy.yml, and store the bespoke Nano Banana illustrations in src/assets/images/custom/.
2. Implement "Frostflake Editorial" tokens for both themes (Flawless Radiance default, Springbloom Missive secondary), Christmas/Winter Snow Mode ([data-season="winter"] auto-enabled Dec 15 – Jan 7 + ?season=christmas override + SeasonToggle), theme/season boot inline script, inline SVG Kamisato crest/sensu/hanko motifs, Navbar, Footer (with the non-affiliation disclaimer), LanguageSwitcher, LegalDialog, and 404.
3. Create src/i18n/{en,id,zh}.ts + helpers and src/data/* with the verified Content Bible from §3 as Localized records, using the verified EN/ID/ZH glossary in §3.7 (including 雪鹤座, 莹辉流华, 花时来信, 红炉一点雪, and the "When It Snows" quote).
4. Build pages /, /about/, /style/, /gallery/, /combat/ (+ optional /quotes/) per §5, including: bespoke sanctuary hero, 2D particle canvas with Christmas multi-depth snowfall preset (reduced-motion aware + pause toggle), Winter Hearth seasonal banner, Chinju Forest Moonlight contrast band, birthday countdown (Sep 28), Frostflake Omikuji quote slip, 2020–2026 chronicle timeline, client-side Amakane Ema wish plaque PNG export, outfit tabs with sensu reveal + Hanakotoba botanical plate, copy-HEX swatches with aria-live, masonry gallery with Original Sanctuary Art filter + <dialog> lightbox + 5 click-to-load YouTube facades, and updated 2025–2026 Freeze combat build tabs.
5. Verify: npm run build with zero errors and zero missing-translation warnings; dist/CNAME present; all pages exist in en, id, zh; manual QA against §8.2 (including mocked Dec 25 / Jan 1 / Jul 1 seasonal snow checks); check output sizes against §8.1 budgets.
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
