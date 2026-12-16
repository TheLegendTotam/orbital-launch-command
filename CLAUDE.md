# Orbital Launch Command

A sci-fi "command bridge" page with a spinning 3D Earth: launch sites rise off the globe as glowing 3D rockets with live countdowns, plus a 3D launch-pad briefing with a liftoff simulation and a to-scale lineup of upcoming rockets.

- **Repository:** https://github.com/TheLegendTotam/orbital-launch-command (public)
- **Hosting:** none yet. If GitHub Pages is turned on (deploy from `main` / root), **every push to `main` goes live within a minute or two.**
- Sister project: `pixel-launch-control` (same owner, same rules).

## Workflow rules (non-negotiable)

1. **Never push to `main` or deploy without the owner's explicit approval for that specific change.** An approval for one change does not carry over to the next.
2. Make every change locally first. Run the local server (below) and let the owner test before anything is pushed.
3. **Substantial changes go on a separate branch** (e.g. `feature/<topic>`). Ask before pushing a branch, and merge into `main` only with approval.
4. Commit only when asked. Use clear messages: a summary line, then a short bullet list of what changed.
5. **Commit identity:** `TheLegendTotam <124314096+TheLegendTotam@users.noreply.github.com>`, set in the repo's local git config with `user.useConfigOnly=true`. Never commit with a real name or personal email.
6. Before pushing anything, check for secrets, personal info and local file paths. This file is committed to the public repo (though excluded from the website by `_config.yml`), so keep it free of them; private notes belong in the git-ignored `CLAUDE.local.md`.
7. Turning on GitHub Pages, changing repo visibility or adding any external service needs the owner's approval.

## Goals

- A fun, fast, single-page 3D view of upcoming launches.
- No build step, no npm dependencies, no backend, no accounts, no tracking, and no secrets anywhere.
- No third-party requests: everything the page loads is served from the site itself.

## Technology stack

- Plain HTML + CSS + vanilla JavaScript. No frameworks, no bundler.
- **Three.js r128**, self-hosted as `vendor/three-r128.min.js` (MIT, licence in `vendor/LICENSE-three.txt`). It is byte-identical to the npm package `three@0.128.0` (verified against the registry's sha512 integrity). If it is ever upgraded, verify the new file the same way and keep the licence alongside it.
- **Fonts:** self-hosted Chakra Petch (400–700) and Share Tech Mono (`fonts/`, Latin + Latin Extended, `.woff2`) under the SIL OFL 1.1. The licence files must stay alongside the fonts.
- **Earth imagery:** `img/earth-day.jpg` (NASA Blue Marble: Next Generation, December 2004, `world.topo.200412.3x5400x2700.jpg`, resized to 4096x2048, JPEG q84, about 825 KB) and `img/earth-night.jpg` (NASA Black Marble 2016 `BlackMarble_2016_01deg.jpg`, resized to 2048x1024, about 130 KB). Both are public domain from science.nasa.gov; NASA asks for the credit "NASA Earth Observatory" (in the footer). Clouds are still generated in the page.
- **Coastlines (fallback):** `data/land.js`, loaded before `script.js`. It was rasterised from Natural Earth `ne_50m_land` (public domain) with a one-off script that is not kept in the repo; to rebuild it, scan-fill the polygons at 1440x720 cells (cell centres, even-odd rule) and run-length encode each row (base 36, starting with water). `landAt(lon,lat)` in `script.js` reads it.
- **Data:** a built-in schedule snapshot inside `script.js` (Dec 15, 2026, from Space Launch Live and SpaceNexus, credited in the footer). There is no live data feed.
- **Local dev server:** `dev/serve.mjs`, Node built-ins only, git-ignored and never deployed.

## File layout

```
index.html        Markup, CSP + referrer meta tags, footer credits
styles.css        @font-face rules, then all page styles (CSS custom properties in :root)
script.js         All behaviour (classic script, loaded after three)
vendor/           three-r128.min.js + LICENSE-three.txt
img/              earth-day.jpg + earth-night.jpg (NASA, public domain)
data/land.js      LAND_RLE: 0.25° land mask (run-length encoded) from Natural Earth 1:50m land, public domain
fonts/            9 woff2 files + OFL-ChakraPetch.txt + OFL-ShareTechMono.txt
.gitignore        Secrets, logs, OS/editor files, dev/, .claude/, CLAUDE.local.md, node_modules/
_config.yml       GitHub Pages: excludes CLAUDE.md / CLAUDE.local.md from the published site
CLAUDE.md         This file (in the repo, not on the website)
dev/serve.mjs     Local-only preview server (git-ignored)
.claude/          Local Claude Code config: launch.json with server name "site", port 8766 (git-ignored)
```

## Security model (keep these properties)

- **CSP** (meta tag in `index.html`): `default-src 'none'`; scripts, styles and fonts from `'self'` only; images `'self'` and `data:`; `connect-src 'none'`. No `'unsafe-inline'` for scripts **or styles**: no inline `<script>`, no `<style>` blocks, no `style="..."` attributes in markup or `innerHTML` templates (setting `el.style.x` from JS is fine), no inline event handlers, no `eval`. **Adding any external host, or any network request, means updating the CSP and getting approval first.**
- **Referrer:** `<meta name="referrer" content="no-referrer">`.
- **HTML output:** anything that isn't a constant must go through `esc()` inside `innerHTML` templates, or be set with `textContent`.
- **Watch-live links** only go to the hand-checked official pages in `WATCH`, or to a YouTube search whose query is URL-encoded. They open in a new tab with `rel="noopener noreferrer"`. The CSP does not restrict link navigation, so it needs no change for new entries.
- **Country flags** are drawn as pixel art in the page and used as `data:` images (allowed by `img-src`); `flag()` only draws codes that have an own-property entry in `FLAGS`.
- **Routing:** check `Object.prototype.hasOwnProperty.call(byId, id)` before opening a launch, never a plain `byId[id]` check (otherwise `#launch-__proto__` crashes the page).
- **If live data is ever added:** treat all API and cached data as untrusted, as `pixel-launch-control` does (sanitise text, reduce IDs to `[a-z0-9-]`, whitelist statuses, never use URLs or images from the API, fetch with `credentials:'omit'` and `referrerPolicy:'no-referrer'`, cache and back off). Remember that `localStorage` is shared by every Pages site under `thelegendtotam.github.io`.
- **No credentials anywhere.** A paid API key can never go in client-side code; that would need a server or proxy (discuss first).

## Cost guardrails (goal: $0 per year)

- Nothing in this project can bill anyone: no backend, database, analytics, API keys or payment-linked service.
- **No paid or metered service without the owner's explicit approval**, and only free tiers with a hard cap that fails closed.
- **Keep the repo public** (Pages on a private repo needs a paid plan). No Git LFS, Packages or Codespaces. Keep the published site under 5 MB (currently about 2 MB: Three.js plus the two NASA images).

## Local development

```powershell
node dev/serve.mjs
```

Run it from the project folder, then open http://localhost:8766/ and press Ctrl+C to stop. In Claude Code, `preview_start` with the name `site` runs the same thing. The server listens on 127.0.0.1 only, answers only GET/HEAD for localhost, and serves only allowlisted file types inside the project (never dot-files or `dev/`).

**PowerShell note:** the owner's execution policy is the Windows default, so `npm.ps1` is blocked. Use `npm.cmd` / `npx.cmd` if npm is ever needed, and **never change the execution policy**.

## Important decisions (and why)

- **Secured on Dec 15, 2026** to match `pixel-launch-control`: split the original single file into HTML/CSS/JS (code moved as-is), self-hosted Three.js and fonts so visitors' IPs aren't sent to Google or Cloudflare, added a strict CSP and no-referrer policy, and fixed the `#launch-__proto__` router crash.
- **Country flags and watch-live links** (Dec 15, 2026), ported from `pixel-launch-control` (same `FLAGS` art, `WATCH` list and `watchLink()`). Flags show in the launch list, globe labels, launch-row HUD and briefing; each site has a `cc` country code (Kourou uses `FR`). Flags are drawn, not emoji, because Windows shows flag emoji as letters.
- **Real coastlines** (Dec 15, 2026): the original hand-made 5° land bands put Starbase in Mexico and left out Florida, so the globe now uses a 0.25° Natural Earth land mask (about 28 KB). The random edge noise and the fake Antarctica cutoff were removed; terrain colours, clouds and city lights are still generated. Florida, the Gulf coast, Cuba, Hainan and every launch site were checked against it.
- **Detailed Falcon 9 and Starship** (Dec 15, 2026): built at real size by `buildF9()` / `buildSS()` (the `detailed rockets` section; specs opt in with `hd:`). Surface detail is painted on canvases in the page (colour + bump maps: panel seams, soot, steel weld rings, hex heat-shield tiles), so nothing is downloaded. Falcon 9 has 9 engines, folded legs, grid fins, raceways and a tangent-ogive fairing; Starship has 33 engines, a vented hot-staging ring, 3 grid fins, tiles on one side (angle `TA`) and four flaps. Each 3D scene gets reflections from `envFor()`, a generated sky/ground environment (no image files). Bespoke builders are for rockets that need special shapes; every other rocket goes through `buildGen()`.
- **Launch-row cards show the country flag and name** (Dec 15, 2026).
- **All other rockets detailed** (Dec 15, 2026): the old flat builder was replaced by `buildGen()`, which reads each spec in `R` (stages `st`, fairing `fa`, boosters `bo`, `legs`/`fins`) plus `x`: engine layout `en` (`lay` = rings of `[count, radius]`), booster nozzles `boEn`, a painted national `flag` on stage `flagSeg`, and `soot` for reusable boosters. It adds panel seams, weathering, raceways, real engine counts (Electron 9, Long March 10A 7, Hyperbola-3 9), booster nose cones, and folded legs plus grid fins on reusable rockets. Ariane 62 has no flag because `FLAGS` has no EU flag. A new rocket only needs a spec (with `x`) in `R` and its API names in the alias tables.
- **Flag hexagons and liftoff on the globe** (Dec 15, 2026): each globe hexagon shows its country's flag behind the launch count (set as the CSS variable `--fl` from JS, so no inline style in markup), with the old colour kept as the border: cyan normally, amber for the next launch, white when selected, and pulsing red (`.live`) from T-10 min to T+10 min. At T-0 the rocket climbs off its pad, pitches over (east; south from Vandenberg) and arcs into space with a fading exhaust trail (`flyStep()` in `initGlobe`). While a launch is within 10 minutes after T-0 the climb replays every 25 s so late visitors still see it (not for reduced-motion visitors).
- **NASA Earth imagery** (Dec 16, 2026): the generated globe looked fuzzy (1024x512) and its colours were invented, so the day and night maps are now NASA images, loaded with `THREE.TextureLoader` from `img/` (same origin, allowed by `img-src 'self'`). The generated textures are built first and stay as the fallback if an image fails; the loading overlay waits for the images, up to 6 s. The night shader keeps only the warm city lights from Black Marble plus a faint moonlit land tint.
- **Holiday decorations are date-limited** (Dec 15, 2026), ported from `pixel-launch-control` but drawn smooth instead of pixel art: draped C9 bulbs around the globe frame (`.xlights`, redrawn by a ResizeObserver, seeded so the string hangs the same way every visit, steady glow), a Santa hat on the O of "Orbital" (`.hat`, tip flopping left), a snowdrift under the title (`.drift`) and snowfall behind the header (`.snow`, still for reduced-motion visitors). Shown only Dec 1 to Jan 6 by the visitor's local date. To retire them for good, delete the `holiday decorations` section at the end of `script.js` and its CSS block at the end of `styles.css`.
