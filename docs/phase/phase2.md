# Phase 2 — 3D Model Studio (`/model/`)

> **Status:** Planned — starts only after Phase 1 is shipped. Plan only, not yet implemented.
> **Language rule (AGENTS.md):** this document is written in English only.
> **Parent document:** [ayaka_id_website_plan.md](../ayaka_id_website_plan.md)
> **Previous phase:** [phase1.md](./phase1.md) (2D website) · **Next phase:** [phase3.md](./phase3.md) (dating-sim mini-game, future)

---

## 1. Phase Overview & Goals

Phase 2 adds the signature interactive feature to the existing Phase 1 shell: a **3D Model Studio** page at `/model/` (localized `/id/model/`, `/zh/model/`) that renders Kamisato Ayaka's game models in the browser with animation playback, pose freeze, per-part layer toggles, camera/lighting presets, PNG/WebM capture, and shareable state links — feature parity in spirit with the viewer on `skowt.cc` (UI/UX reference only; no assets or code are copied from it).

**Hard constraints inherited from Phase 1**

- Static site on GitHub Pages (`https://ayaka.id`, repo `akbaryahya/ayaka.id`), no Next.js, no server, no functions, no database.
- Locales EN (`/`), ID (`/id/`), ZH (`/zh/`); all new UI strings go through `src/i18n/*`; no hard-coded text.
- 2D pages stay as fast as they were: **three.js and model files are loaded only on `/model/`**, dynamically.
- GitHub Pages soft limits (site ≤ 1 GB, 100 GB/month bandwidth) drive the **poster-first, click-to-load** policy.

**Non-goals for Phase 2:** dating-sim / visual-novel gameplay and story scripting (Phase 3). Phase 2 only has to leave the viewer modular enough for Phase 3 to drive it.

**Deliverables**

| # | Deliverable |
| :- | :--- |
| 1 | Model pipeline script + documentation (frame dump → Blender/XXMI Tools → glTF → `gltf-transform`) |
| 2 | Two optimized outfit GLBs + posters + manifests (`radiance`, `springbloom`) in `public/models/ayaka/` |
| 3 | `/model/` page: dark stage, control dock (timeline + Animations/Pose/Layers/View/Capture), asset rail, mobile layout |
| 4 | Viewer modules in `src/viewer/*` with toon shading + inverted-hull outline, animation clips, capture, share-state |
| 5 | Poster-first click-to-load, fallbacks (no WebGL / context lost / reduced motion), i18n in all 3 locales |
| 6 | Nav entry "3D Model" added to the Phase 1 navbar; Home gets a 3D teaser card that deep-links to `/model/` |

---

## 2. Research Notes & Decisions (3D-specific)

| Topic | Finding | Decision |
| :--- | :--- | :--- |
| **Renderer** | `<model-viewer>` keeps its UI in Shadow DOM (hard to restyle), is designed for embedding, and has limited procedural animation control. A custom three.js scene gives full control over the timeline, skinning outlines, capture and share state. | **Custom three.js viewer** (ESM) with `GLTFLoader`, `AnimationMixer`, `OrbitControls`, `MeshoptDecoder`. |
| **Model source** | Genshin characters are drawn from vertex/index buffers (`.vb` / `.ib`) captured with 3DMigoto-style frame dumps; textures are dumped with them. The XXMI Tools Blender add-on (GIMI lineage) imports frame-dump folders into Blender. | Frame dump → Blender + XXMI Tools → clean/named parts → glTF export. |
| **Optimization** | `gltf-transform optimize` defaults to **Meshopt** geometry compression (`EXT_meshopt_compression`) and can compress textures to WebP; `optimize` also flattens/joins meshes by default, which destroys the node names the *Layers* panel needs. | Run `gltf-transform optimize` with `--flatten false --join false` (or run individual `prune → dedupe → weld → quantize → meshopt` commands), `--texture-compress webp`, `--texture-size 1024`, then verify with `gltf-transform inspect`. Viewer must call `loader.setMeshoptDecoder(MeshoptDecoder)`. |
| **Toon look** | glTF cannot carry custom fragment shaders, so the anime look is rebuilt at runtime. | `MeshToonMaterial` with a 3–4 step `gradientMap` (NearestFilter) + rim/Fresnel; **inverted hull outline** (backface shell pushed along smoothed normals), skinned with the same skeleton/bind matrix, thickness scaled by clip-space `w` for constant pixel width, `polygonOffset` + `renderOrder` to avoid seams. |
| **Animations** | Gameplay/quest clips are captured through the same frame-dump tooling and imported into Blender as actions/NLA tracks, then exported as glTF animations. | Curate a small set (§5.3); bake at 30 fps; trim loops; strip unused clips before export so file size stays inside budget. |
| **Screenshots** | Reading from a WebGL canvas requires either `preserveDrawingBuffer: true` (perf cost) or rendering right before capture. | Keep `preserveDrawingBuffer: false`; render one frame on demand right before `canvas.toBlob()`. |
| **Recording** | `canvas.captureStream()` + `MediaRecorder` (WebM/VP9 or VP8) works in current Chromium/Firefox without extra libraries; Safari support is partial. | Provide WebM recording where `MediaRecorder.isTypeSupported('video/webm')` is true; hide the button otherwise. |
| **Share state** | GitHub Pages has no backend; URL query state is the cheapest persistence. | Serialize `{m, clip, t, speed, loop, cam, bg, shade, layers}` in the query; restore on load (the presence of `m=` counts as consent to load the model). |
| **GitHub Pages limits** | Site ≤ 1 GB, bandwidth ≤ 100 GB/month (soft). A 12 MB model auto-loaded on every visit would burn bandwidth quickly. | Poster-first: show poster + "Load 3D model · N MB" button; only fetch GLB (and three.js) after the click or when a share link requests it. Cache-busting via versioned filenames (`model.v1.glb`). |
| **LFS** | GitHub Pages does not serve Git LFS pointer files. | Commit GLBs as normal binary files in `public/models/` (keep them small). |

---

## 3. Where Phase 2 Plugs Into Phase 1

| Area | Change |
| :--- | :--- |
| Navbar | Add *3D Model* link between *Style* and *Gallery* (all locales). |
| Home | Add a **3D Teaser** card: poster image + "Open 3D Model" → `/model/`; must not import three.js. |
| i18n | Add a `model.*` namespace to `en.ts` / `id.ts` / `zh.ts` (tabs, buttons, status texts, layer names, clip groups, capture labels, fallback messages). |
| Data | New `src/data/models.ts` exporting `ModelOutfit[]` (§4.2). |
| Styles | New `stage.css` tokens for the fixed dark stage; no changes to the Phase 1 theme tokens. |
| Build | No workflow change required: `public/models/**` is copied into `dist/` by Astro as-is. |

---

## 4. Data & Manifest Schemas

### 4.1 `public/models/ayaka/<outfit>/manifest.json`

```json
{
  "id": "radiance",
  "version": 1,
  "glb": "model.v1.glb",
  "bytes": 11940000,
  "heightMeters": 1.61,
  "triangles": 54800,
  "nodeGroups": ["body", "face", "hair", "outfit", "accessories", "weapon", "effects"],
  "clips": [
    { "id": "idle", "file": "model.v1.glb", "duration": 2.0, "loop": true, "group": "idle" },
    { "id": "walk", "file": "model.v1.glb", "duration": 1.1, "loop": true, "group": "move" },
    { "id": "burst", "file": "clips/burst.v1.glb", "duration": 3.4, "loop": false, "group": "combat" }
  ]
}
```

- `clips[].file` allows a heavy clip to ship as a separate small GLB that is fetched when selected (keeps the main GLB under budget).
- `nodeGroups` lists which layer toggles are available for this outfit; missing groups hide the toggle instead of erroring.

### 4.2 `src/data/models.ts`

```ts
import type { Localized } from '../i18n';

export interface ModelClip {
  id: string;
  name: Localized;
  duration: number;
  loop: boolean;
  group: 'idle' | 'move' | 'combat' | 'story';
}

export interface ModelOutfit {
  id: 'radiance' | 'springbloom';
  name: Localized;
  glb: string;        // /models/ayaka/radiance/model.v1.glb
  poster: string;     // /models/ayaka/radiance/poster.webp
  bytes: number;
  heightMeters: number;
  clips: ModelClip[];
  nodeGroups: string[];
  credit: Localized;
}
```

The manifest is generated by the pipeline script; `models.ts` is by hand and holds only localized display names + paths.

---

## 5. `/model/` Page Specification

### 5.1 Layout

- **Desktop (≥ 1024 px):** two columns — full-bleed 3D **stage** on the left (~70%) and a scrollable **asset rail** on the right (~340 px, collapsible). A floating **control dock** sits bottom-center over the stage.
- **Mobile (< 1024 px):** stage on top (~60vh), control dock directly below it, asset rail becomes a horizontal tab strip + grid below.
- Stage background is the fixed dark graphite vignette (`#0B0F17` → `#121826`), independent of the page theme. Page chrome (navbar/footer) keeps the active Phase 1 theme.

### 5.2 Stage

- Ground: soft contact shadow (baked radial-gradient sprite under the feet) and optionally a subtle reflection plane only when `devicePixelRatio ≤ 2` and the device is not flagged as low-power.
- Default camera: three-quarter front, full body with ~10% margin; `OrbitControls` with damping, zoom limits (0.5×–2.5×), limited pan; double-click or the *Reset view* button restores the default.
- Height chip: "1.61 m model" derived from the bounding box after load and cross-checked with the manifest.
- Ambient 2D/3D particles are **off by default** on this page.

### 5.3 Control dock

**Timeline row** (mirrors the reference layout):

`play/pause  [clip selector ▾]  |◀  ◀  ▮▮▮▮●──  ▶  ▶|  0.72 s of 2.00 s  1×  loop`

- Play/Pause (`Space`), jump to start/end, frame step, scrubbable range input, live readout `x.xx s of y.yy s` (`Intl.NumberFormat` per locale), speed menu (0.25× / 0.5× / 1× / 2×), loop toggle.
- The clip selector lists clips grouped by `group`; switching clips uses `AnimationMixer` cross-fade (0.2 s, skipped under reduced motion).

**Capability tabs** (icon + localized label):

| Tab | Contents |
| :--- | :--- |
| **Animations** | Grouped clip list (*Idle*, *Movement*, *Combat*, *Story*) with name, duration, loop badge. Planned clips: `Idle`, `Idle (weapon)`, `Walk`, `Run`, `Jump`, `Normal Attack (4-hit)`, `Charged Attack`, `Elemental Skill — Hyouka`, `Elemental Burst — Soumetsu`, `Chinju Dance` (story quest). Only clips that actually exist in the manifest are shown. |
| **Pose** | Freeze at current frame (scrub still works while paused), *Bind pose / A-pose* reset, *Turntable* auto-rotate toggle, loop in/out points for a segment. |
| **Layers** | Visibility toggles per `nodeGroups` entry: *Body, Face, Hair, Outfit, Accessories, Weapon (Mistsplitter Reforged), Effects*, plus *Outline* on/off and shading mode *Toon* (default) / *PBR*. |
| **View** | Camera presets (*Front, Three-quarter, Side, Back, Portrait*), FOV slider, background (*Stage dark, Transparent, Light*), lighting preset (*Studio, Moonlight, Festival warm*), auto-rotate toggle. |
| **Capture** | PNG screenshot (1× / 2×, optional transparent background), WebM clip (≤ 10 s with progress, hidden if unsupported), *Copy share link* (`?m=radiance&clip=idle&t=0.72&speed=1&cam=0.35,0.12,1.0&bg=dark&shade=toon`). |

- The reference's "Saved" button has no backend: implement it as a local **Bookmark** (star) stored in `localStorage` (`ayaka.models.bookmarks`).

### 5.4 Asset rail (right column)

- Header: *Genshin Impact / 3D Models* breadcrumb, title **Kamisato Ayaka**, metadata (model height, file size, last updated), *"See all"* → `/gallery/`.
- Grouped thumbnails echoing the reference grouping: *Models* (Flawless Radiance, Springbloom Missive), *Art*, *Namecards*, *Character Sheets*, *Icons*, *Kit*, *More* — the non-model groups reuse the Phase 1 gallery data (filtered by category) and open the same lightbox dialog.
- Clicking a *Models* thumbnail swaps the loaded GLB (dispose first); active item highlighted with `aria-pressed`.
- Rail footer: asset credit + link to the legal modal.

### 5.5 States & fallbacks

| State | Behaviour |
| :--- | :--- |
| **Poster / click-to-load (default)** | Stage shows the pre-rendered poster + "Load 3D model · 12 MB" button with a short bandwidth note. Nothing 3D is fetched until clicked (or until a share link requests it). Choice remembered per session. |
| **Loading** | Progress bar with percentage and bytes (from `GLTFLoader` `onProgress`), cancelable. |
| **Ready** | Dock enabled; poster removed; render loop runs (pausing when hidden/off-screen). |
| **Switching outfit** | Preload the other outfit's main GLB after first idle (`requestIdleCallback`); dispose geometries, textures, materials and the old mixer before mounting the new model. |
| **No WebGL / context lost** | Revert to poster + non-blocking message; the rail stays usable. Listen for `webglcontextlost` and attempt one restore. |
| **`prefers-reduced-motion`** | No auto-rotate, no particles, animations start paused, no cross-fade. |
| **Manifest mismatch** | Unknown clip or missing node group: hide the affected control, log a console warning, never throw. |

### 5.6 Engine rules

- three.js is imported dynamically inside `/model/` only: `await import('../../viewer/main')` after the load button is pressed (or immediately for a share link). No other page may import `src/viewer/*`.
- Loader setup: `GLTFLoader` + `setMeshoptDecoder(MeshoptDecoder)` from `three/examples/jsm/libs/meshopt_decoder.module.js`.
- Renderer: antialias on, `outputColorSpace = SRGBColorSpace`, `setPixelRatio(Math.min(devicePixelRatio, 2))`, `preserveDrawingBuffer: false`.
- Loop: `renderer.setAnimationLoop`; stop when `document.hidden` or the canvas is off-screen (`IntersectionObserver`); render-on-demand when paused and the camera is idle.
- Capture: call `renderer.render(scene, camera)` then `canvas.toBlob()` (use `toBlob(cb, 'image/png')`; for 2× output temporarily resize + render at 2× then restore).
- Dispose on unmount / outfit switch: `geometry.dispose()`, `texture.dispose()`, `material.dispose()`, `mixer.uncacheRoot()`, `renderer.dispose()`.
- Bundle only what is needed: import named three.js modules (`three/src/Three.js` style ESM imports via `three`) and example modules individually so Vite tree-shakes; target ≈ 170 KB gzip for the viewer chunk.
- Expose a tiny read-only API on the page (`window.ayakaStudio = { play(clipId), setPose(t), setCamera(preset), setLayer(name, visible) }`) to be reused by Phase 3; keep it documented in `src/viewer/README.md`.

---

## 6. Model Pipeline (Offline, Reproducible)

Everything in this section runs on the developer machine, never at build time on CI (CI must stay fast and reproducible from committed artifacts).

### 6.1 Steps

| Stage | Tooling | Output |
| :--- | :--- | :--- |
| 1. Capture | In-game 3DMigoto-style **frame dump** of Ayaka in each outfit (targeted dump so only her buffers are captured); textures dumped alongside | `.vb` / `.ib` / texture files |
| 2. Import & assemble | **Blender** + **XXMI Tools** add-on: import the dump, assign textures, fix face/eye shading if needed | Blender scene |
| 3. Organize | Rename parts to the agreed groups (*Body, Face, Hair, Outfit, Accessories, Weapon, Effects*); drop helper meshes; origin at feet; scale to meters; verify height ≈ 1.61 m | Named scene graph |
| 4. Animate | Capture the curated animation set with the same frame-dump tooling; import to Blender; bake 30 fps; trim seamless loops; keep only the list in §5.3 | Actions / NLA tracks |
| 5. Export | Blender glTF 2.0 exporter → `.glb` (animations included, normals recomputed, modifiers applied, **no baked outline**) | raw `.glb` |
| 6. Optimize | `gltf-transform inspect` → `gltf-transform optimize raw.glb out.glb --flatten false --join false --compress meshopt --texture-compress webp --texture-size 1024`; verify again with `inspect` | final `.glb` |
| 7. Publish | Copy to `public/models/ayaka/<outfit>/model.v<version>.glb`; write `manifest.json`; keep a `raw/` copy outside the repo | site assets |
| 8. Poster | Render a posed three-quarter poster in Blender approximating the toon look → WebP/AVIF (≤ 150 KB) | `poster.webp` |

**Budgets:** ≤ 60 k triangles; main GLB ≤ 15 MB including the default clip set; textures ≤ 2K (1K preferred for tiling/face masks); poster ≤ 150 KB; total `public/models/` ≤ 60 MB.

**`scripts/models/optimize.sh` (shape)**

```bash
#!/usr/bin/env bash
# usage: optimize.sh raw.glb public/models/ayaka/radiance/model.v1.glb
set -euo pipefail
IN="$1"; OUT="$2"
npx --yes @gltf-transform/cli inspect "$IN"
npx --yes @gltf-transform/cli optimize "$IN" "$OUT" \
  --flatten false --join false \
  --compress meshopt \
  --texture-compress webp --texture-size 1024
npx --yes @gltf-transform/cli inspect "$OUT"
```

> Keep `--flatten false --join false`: flattening/joining destroys the named nodes and separate meshes that the **Layers** panel and per-part outline shells rely on.

### 6.2 Runtime look (rebuilt in the viewer)

- **Toon shading** — `toon.ts`: convert loaded `MeshStandardMaterial`s to `MeshToonMaterial` keeping `map`/`normalMap`/`emissiveMap`; attach a 3–4 step `DataTexture` gradient map (`NearestFilter`), rim/Fresnel term for the icy edge; face meshes use a softer 2-step ramp. Keep original materials cached for the *PBR* mode toggle.
- **Outline** — `outline.ts`: for each skinned/static mesh, build a shell (shared geometry or cloned) rendered with `BackSide`, vertex offset along smoothed normals scaled by clip-space `w` for constant pixel width; for `SkinnedMesh`, bind the shell to the same skeleton and bind matrix; `polygonOffset` + `renderOrder` to avoid seams; toggleable.
- **Lighting** — hemisphere + key directional + a cool rim directional; presets change intensities/colors only (no environment map download; a tiny procedural gradient env texture is fine).
- **Ground** — a radial-gradient alpha sprite under the feet; shadow map not required.

### 6.3 Viewer module layout (`src/viewer/`)

| Module | Responsibility |
| :--- | :--- |
| `main.ts` | Bootstrap after click-to-load / share-state; wires modules; exposes `window.ayakaStudio`; error + WebGL fallback |
| `scene.ts` | Renderer, camera, controls, lights, ground, resize, render loop, visibility pause |
| `model.ts` | GLB loading, manifest fetch, node-group discovery, outfit switching, disposal |
| `toon.ts` / `outline.ts` | Material conversion (with PBR cache) and outline shell creation |
| `clips.ts` | `AnimationMixer`, clip selection, cross-fade, speed, loop, scrubbing, pose freeze, secondary clip GLB lazy-load |
| `ui.ts` | Dock, tabs, timeline, rail bindings; i18n label injection from `data-*` attributes |
| `capture.ts` | PNG screenshot (`toBlob`), WebM recording (`canvas.captureStream` + `MediaRecorder`) |
| `share-state.ts` | Serialize/restore query params |

---

## 7. Quality Gates

### 7.1 Budgets

| Metric | Target |
| :--- | :--- |
| `/model/` before clicking *Load 3D model* | ≤ 300 KB (HTML/CSS/poster/UI); no three.js, no GLB |
| Viewer JS chunk (gzip) | ≤ 200 KB (three.js + loader + modules, tree-shaken) |
| Main GLB per outfit | ≤ 15 MB (target 8–12 MB); secondary clip GLB ≤ 4 MB |
| `public/models/` total | ≤ 60 MB |
| Time to interactive on desktop after click (fast connection) | ≤ 3 s for 12 MB; progress shown throughout |
| Lighthouse on 2D pages | unchanged from Phase 1 budgets |
| Lighthouse on `/model/` (before load) | Performance ≥ 90, Accessibility ≥ 95 |

### 7.2 Functional QA checklist

- [ ] `/model/` in EN/ID/ZH renders all UI strings from dictionaries; zero hard-coded English.
- [ ] Poster-first: no request for `*.glb` or three.js chunk until the load button is pressed (verify in DevTools Network).
- [ ] Timeline: play/pause (`Space`), scrub, speed, loop, clip switching with cross-fade; `0.72 s of 2.00 s` format localized.
- [ ] Pose: freeze, scrub while paused, bind-pose reset, turntable.
- [ ] Layers: each node group toggles visibility; outline toggle; toon/PBR switch keeps textures.
- [ ] View: presets, FOV, background dark/transparent/light, lighting presets.
- [ ] Capture: PNG at 1× and 2× (transparent option), WebM record (≤ 10 s) where supported, share link restores model/clip/time/camera/background/shading/layers.
- [ ] Outfit switch disposes old resources (check `renderer.info.memory` returns to baseline).
- [ ] Fallbacks: WebGL disabled → poster + message; `prefers-reduced-motion` → paused, no auto-rotate; missing clip → control hidden, no crash.
- [ ] Rendering pauses when tab hidden or stage off-screen; DPR capped at 2.
- [ ] Mobile (< 1024 px) layout usable in portrait; touch orbit works; no horizontal scroll.
- [ ] Phase 1 checkbox (no three.js in bundle for other routes): grep `dist/_astro` — the viewer chunk is referenced only by the model page.

### 7.3 Legal gate

- Footer disclaimer + credit line in the asset rail (artist/source note + "extracted from game files, non-commercial fan use").
- Model files live only under `public/models/` so they can be removed quickly; the page must still render the poster and rail without them.
- No watermarking mimicking `skowt.cc`; no assets copied from other sites.

---

## 8. Build Order, Definition of Done & Master Prompt

### 8.1 Build order

1. **2.1 Pipeline & first model** — set up Blender + XXMI Tools locally; extract Flawless Radiance; name parts; export raw GLB; run `optimize.sh`; produce poster + manifest.
2. **2.2 Viewer core** — `scene.ts` + `model.ts` + `toon.ts` + `outline.ts`; static dark stage, orbit controls, contact shadow, render loop + visibility pause; verify the GLB renders with outlines and toon shading.
3. **2.3 Animation & timeline** — `clips.ts` + timeline row: clip selector, scrub, speed, loop, cross-fade, pose freeze, secondary clip GLB loading.
4. **2.4 Dock tabs & rail** — Layers / View / Capture panels, capture PNG/WebM, share-state serialize/restore, asset rail with outfit switching and gallery reuse; `localStorage` bookmarks.
5. **2.5 Page shell & states** — `ModelStudio.astro` stage + poster + click-to-load, progress, fallbacks, mobile layout, nav + Home teaser, i18n keys in all 3 locales.
6. **2.6 Second outfit & budget pass** — Springbloom Missive pipeline (same script), preload-on-idle, verify `public/models/` ≤ 60 MB and `/model/` budgets; QA checklist; legal gate.

### 8.2 Definition of Done

- `/model/` live on `https://ayaka.id/model/` (+ `/id/model/`, `/zh/model/`) with both outfits, all dock tabs and capture/share working.
- §7.1 budgets met; §7.2 checklist ticked; §7.3 legal gate passed.
- `scripts/models/` contains the optimization script and a short pipeline note; `src/viewer/README.md` documents the `window.ayakaStudio` API for Phase 3.
- Phase 1 pages unchanged in size/performance (no three.js leak into other routes).

### 8.3 Master Prompt (copy-paste into an AI coding agent in the IDE)

```text
Read `docs/phase/phase2.md` end to end, plus `docs/phase/phase1.md` for the existing site conventions.
They are the single source of truth for Phase 2 of ayaka.id.

Preconditions:
- Phase 1 is already implemented (Astro static site, i18n en/id/zh, GitHub Pages, tokens/layout).
- Two optimized GLBs + posters + manifests exist under public/models/ayaka/{radiance,springbloom}/ as produced
  by the pipeline in §6 (if not yet present, implement the pipeline scripts and document the Blender steps first).

Constraints:
- three.js is imported dynamically on /model/ only. No three.js dependency in any other route.
- Static only, no backend; bookmarks/language/preferences go to localStorage; viewer state goes to the URL query.
- All UI text comes from src/i18n dictionaries; no hard-coded strings. Docs and code comments in English.

Tasks (follow §8.1):
1. Implement src/viewer/* per §6.3 and the ModelStudio page per §5: poster-first click-to-load, dark stage, orbit controls,
   control dock (timeline + Animations/Pose/Layers/View/Capture tabs), asset rail, mobile layout, states and fallbacks.
2. Add toon shading + inverted-hull outline (toon.ts/outline.ts) with Toon/PBR and outline toggles.
3. Implement AnimationMixer clip playback with cross-fade, speed, loop, scrubbing, pose freeze, and secondary clip GLB loading.
4. Implement PNG capture (toBlob), WebM recording where supported, share-link serialize/restore, and the window.ayakaStudio API.
5. Add the i18n `model.*` keys in en/id/zh, the navbar link, and the Home teaser card (no three.js import there).
6. Verify: npm run build zero errors; DevTools Network on /model/ shows no GLB/three.js before the load click; QA against §7.2; sizes against §7.1.
```

---

## References

- [skowt.cc — Genshin Impact 3D model viewer (UI/feature reference only)](https://skowt.cc/games/genshin-impact/3d-models) · [skowt.cc — Kamisato Ayaka roster page](https://skowt.cc/games/genshin-impact/roster/kamisato-ayaka)
- [Google model-viewer — FAQ / limitations](https://modelviewer.dev/docs/faq.html) · [model-viewer capability notes](https://3dtoolwiki.com/tools/google-model-viewer)
- [Three.js Toon Shading & Outlines guide](https://threejsresources.com/guides/toon-shading-outlines) · [Three.js shaders live demo](https://polyfork.dev/threejs-shaders) · [Three-js-Anime-Shader](https://github.com/ZaneAtega/Three-js-Anime-Shader)
- [glTF Transform — CLI](https://gltf-transform.dev/cli) · [glTF Transform — `optimize` practical guide](https://compress-glb.com/blog/gltf-transform-optimize/) · [donmccurdy/glTF-Transform](https://github.com/donmccurdy/glTF-Transform)
- [SilentNightSound/GI-Model-Importer](https://github.com/SilentNightSound/GI-Model-Importer) · [Divine Skins Wiki — Frame dump](https://wiki.divineskins.gg/en/docs/genshin-impact/basics/frame-dump) · [Divine Skins Wiki — XXMI Tools for Blender](https://wiki.divineskins.gg/en/docs/genshin-impact/tools/blender-add-on)
- [GitHub Pages limits](https://supadrop.host/blog/github-pages-limits/)
