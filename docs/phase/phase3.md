# Phase 3 — Dating-Sim Mini-Game *(future homework / PRD only)*

> **Status:** Future — NOT scheduled, NOT researched to implementation depth. This is a product-level PRD to keep the idea and constraints on record; refine it only after Phase 1 and Phase 2 are done.
> **Language rule (AGENTS.md):** this document is written in English only.
> **Parent document:** [ayaka_id_website_plan.md](../ayaka_id_website_plan.md)
> **Previous phases:** [phase1.md](./phase1.md) (2D website) · [phase2.md](./phase2.md) (3D Model Studio)

---

## 1. Concept

A small browser-based **Ayaka simulation / dating-sim** experience embedded on `ayaka.id` (working route `/sim/`), where the visitor spends a few in-story days with Kamisato Ayaka: talking with her, choosing gifts, attending events (tea ceremony, the Amakane Island festival, the Chinju Forest dance), and reaching one of several endings depending on an affection level and the choices made.

It is a **fan homage**, not a full game: short, self-contained (15–30 minutes), non-commercial, and bilingual/trilingual like the rest of the site. It does not attempt to reproduce Genshin Impact's systems, and it must stay clearly labeled as an unofficial fan project.

**Constraints that carry over from Phase 1 & 2**

- Same static site on GitHub Pages (`https://ayaka.id`, repo `akbaryahya/ayaka.id`), no Next.js, no server, no database, no login.
- Locales EN / ID / ZH; all dialogue and UI localized; no hard-coded strings.
- Static assets only; progress saved client-side (`localStorage`), optionally exportable/importable as a small JSON text the user can copy.
- The 2D website and `/model/` stay fast: the whole simulation is code-split and only fetched on `/sim/`.
- Only official assets + assets already used in Phase 1/2; no new copyrighted rips beyond the existing model/textures; legal/disclaimer rules from Phase 1 apply unchanged.

---

## 2. Research Notes (light pass only)

| Topic | Finding | Tentative direction |
| :--- | :--- | :--- |
| **Scripting / story engine** | **ink** (inkle) is a narrative scripting language built for highly branching stories; **inkjs** is a zero-dependency JavaScript port that runs in browsers, compiles `.ink` → JSON with `inklecate` / `inkjs-compiler`, and exposes a `Story` API (choices, variables, knots, save/load state as JSON). | **ink + inkjs** as the story runtime. Authoring in `.ink` files gives branching, variables (affection), and built-in save state without building a script parser. |
| **Full VN engines** | **Monogatari** is a MIT-licensed web VN engine (script.js + HTML/CSS; ships save/load, rewind, auto-play, skipping). **Ren'Py** 8.5.x can export to the web, but it is a much heavier WASM/runtime package aimed at standalone releases. | Neither is needed if we build a thin custom UI over inkjs with the existing Astro shell. Revisit only if authoring volume grows beyond ink's comfort. |
| **Stage visuals** | Phase 2 already provides a three.js character stage with animations (`window.ayakaStudio`). A dating sim could reuse that stage with a small set of expressive clips + camera presets, or simpler 2D standing art (large transparent PNG/WebP) from the Phase 1 gallery. | **Decision deferred to Phase 3 kickoff.** Preferred: reuse the 3D stage when WebGL is available, fall back to 2D standing art (poster) otherwise. |
| **Saving** | No backend; `localStorage` is sufficient for a single save slot + settings, with inkjs `story.state.toJson()` / `LoadJson()` for the narrative state. | `localStorage` (`ayaka.sim.save.v1`) + a "copy save code" text export. |
| **Audio** | Optional; any music/SFX must be royalty-free or original, and autoplay must never occur before a user gesture. | Skip audio in MVP; add a mute-by-default toggle later. |

---

## 3. MVP Game Design (draft)

### 3.1 Loop

1. Player picks a short name for themselves (default "Traveler"), choosing one of three in-game "days" (or free-play).
2. Each day has 2–3 **scenes** with dialogue (ink), a **choice** that shifts the **Affection** meter, and one **visit** to a location (*Kamisato Estate*, *Hanamizaka streets*, *Amakane Island festival*, *Chinju Forest*).
3. One **gift** per day from a small inventory (warm tea, *Sakura Mochi*, a light novel volume, a flower) — each gift has a loved/liked/neutral/disliked reaction based on the lore in Phase 1 §3.3 (e.g. greasy food = dislike).
4. End of day: a short summary card (affection change, unlocked memory).
5. After the last day: an **ending** based on the affection level and key flags.

### 3.2 Systems (keep minimal)

| System | MVP scope |
| :--- | :--- |
| **Affection** | Integer 0–100, starts at 20; choices and gifts adjust it; thresholds gate endings and some choices |
| **Flags** | A handful of booleans set by choices (e.g. `told_about_tsubaki`, `danced_in_chinju`, `gave_hairpin`) |
| **Scenes** | 6–10 short scenes total in the MVP; each 20–60 lines of dialogue |
| **Endings** | 3: *Kindred Spirits* (high affection + key flags), *Friends of the Festival* (mid), *Distant Noble* (low) |
| **Memory / gallery** | Unlocked ending cards + a small "memories" page stored in `localStorage` |
| **Persistence** | One autosave slot + "start over"; save code copy/paste |
| **Language** | All text in EN / ID / ZH; ink supports multi-language by separate compiled stories per locale or a single story with localized string IDs |

### 3.3 Content outline (placeholder, to be written in Phase 3)

| Scene | Location | Beats | Lore anchor (Phase 1 §3) |
| :--- | :--- | :--- | :--- |
| 1. First Meeting | Kamisato Estate | Tea is served; Ayaka is formal, then warms up | Tea ceremony, Yashiro Commission |
| 2. Hanamizaka Errand | Hanamizaka streets | Helping a shopkeeper; a choice about greasy food | People of Hanamizaka, food dislikes |
| 3. Flower Arrangement | Estate garden | Ikebana lesson; gift choice | *Ikebana*, flower meanings |
| 4. The Missing Volume | Estate study | Light-novel secret revealed | *A Legend of Sword* Vol. 5 |
| 5. Amakane Festival | Amakane Island | Festival, prayer board, hairpin | Story Quest |
| 6. Chinju Forest | Chinju Forest | The dance; final choice | Story Quest climax |
| Ending | — | One of three ending cards | — |

Dialogue tone: courteous, poetic, warm; avoid modern slang; keep her in character (formal at first, playful only when comfortable). All choices must be phrased so that no option is obviously "the wrong answer" — the fun is in the reaction, not in guessing.

---

## 4. Technical Shape (tentative)

```text
src/sim/                     # client-only, imported dynamically from /sim/ only
├── main.ts                  # boot, mounts UI, wires inkjs
├── story.ts                 # inkjs Story wrapper: choices, variables, save/load
├── state.ts                 # affection, flags, inventory, settings → localStorage
├── ui.ts                    # dialogue box, choice buttons, meters, scene backgrounds
├── stage.ts                 # optional bridge to window.ayakaStudio (Phase 2) or 2D sprites
└── i18n-helpers.ts          # picks the compiled story for the current locale
src/content/sim/
├── en/*.ink · id/*.ink · zh/*.ink    # authored stories (compiled to JSON at build time)
└── endings.ts               # ending definitions + localized cards
src/pages/sim.astro (+ [lang]/sim.astro)
src/data/sim.ts              # scene metadata, gifts, locations
scripts/sim/compile-ink.mjs  # inklecate/inkjs-compiler → public/sim/<locale>/*.json
```

- **Build step:** `.ink` → JSON is done at build time (Node script), the JSON is committed or emitted to `public/sim/`. No `.ink` parsing in the browser.
- **Entry:** `/sim/` shows a cover card ("An unofficial Ayaka fan simulation · 15–30 min") with *Start* / *Continue*; nothing is fetched until the player clicks Start (same poster-first discipline as Phase 2).
- **Stage bridge (optional):** if the Phase 2 viewer is present, call `window.ayakaStudio.play('idle')`, `setCamera('portrait')`, `setPose(...)`; otherwise show 2D standing art.
- **Performance:** simulation JS chunk ≤ 150 KB gzip (inkjs is small; no framework); images for scenes: 4–6 backgrounds ≤ 250 KB each in WebP.
- **Accessibility:** dialogue readable with keyboard only (`Enter`/`Space` advance, number keys pick choices), `aria-live` for dialogue text, no flashing, `prefers-reduced-motion` respected, text can be resized.
- **i18n:** each locale has its own compiled ink story (or a single story keyed by localized IDs); UI strings from the existing dictionaries via a `sim.*` namespace.

---

## 5. Open Questions (answer before starting Phase 3)

1. **Visuals:** reuse the Phase 2 3D stage (with extra expressive clips/expressions) or 2D standing art for MVP? The 3D route needs more animation work; the 2D route is faster to ship.
2. **Language handling in ink:** separate `.ink` files per locale vs one file with localized string variables. Separate files are simpler to author and review.
3. **Length:** is the 6-scene MVPs enough, or should it be a single "festival day" vignette (~5 minutes) as an experiment first?
4. **Placement:** a new top-level page `/sim/` or a card inside `/gallery` that opens the simulation? Route `/sim/` with a nav entry seems cleaner; confirm.
5. **Naming/tone:** label as *Simulation* or *Fan Scenario*? (Avoid any wording implying official content.)
6. **Assets:** are new background illustrations needed (Amakane festival, Chinju Forest, estate interior), or can existing official screenshots/art carry the scenes? Any new art needs proper sourcing/credits.

---

## 6. Legal & Safety Notes

- Same non-affiliation disclaimer and footer as the rest of the site; the `/sim/` cover must state "Unofficial fan work, non-commercial".
- No monetization, no real-world purchase, no ads.
- Keep it in character and suitable for all audiences; nothing that contradicts HoYoverse's character guidelines more than the rest of the fan site already does.
- All simulation state is local to the visitor's browser; no data leaves the device.

---

## References

- [inkle/ink — narrative scripting language](https://github.com/inkle/ink) · [inkjs — JavaScript port](https://github.com/y-lohse/inkjs) · [Writing web-based interactive fiction with ink](https://www.inklestudios.com/ink/web-tutorial/)
- [Monogatari — web visual novel engine](https://github.com/Monogatari/Monogatari)
- [Ren'Py alternatives comparison (2026)](https://www.plotbun.com/blog/renpy-alternatives)
- [Phase 1 Content Bible](./phase1.md) · [Phase 2 3D Model Studio](./phase2.md)
