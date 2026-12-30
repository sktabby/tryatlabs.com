# TryAtLabs Learning Universe 🪐

A space‑themed, **frontend‑only** learning game for `learn.tryatlabs.com`. Knowledge is
explored as space: **Universe** (field) → **Galaxy** (topic) → **Solar system** (module)
→ **Planet** (a lesson / quiz / project / boss). Complete planets to earn XP, unlock
badges, and open new worlds.

No backend, no accounts, no database — **all progress lives in the browser's
`localStorage`**. It builds to static files you upload to any host (Hostinger included).

- **Vite + React + TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animation & page transitions
- **react-router-dom** for the 6 routes (BrowserRouter — clean, crawlable URLs for SEO; needs the SPA `.htaccess` fallback on static hosts)
- 2.5D visuals — real cosmic objects drawn in SVG/CSS: universes are **nebulae**,
  galaxies are **spiral galaxies**, systems are **suns with orbiting planets**, and
  planets are **textured spheres** (some ringed) placed on **concentric orbit rings**.
  Parallax starfield + glassmorphism throughout. **No Three.js/WebGL.**

---

## Quick start

```bash
npm install      # installs deps (see "Troubleshooting" if it skips devDependencies)
npm run dev      # http://localhost:5173  — live dev server
npm run build    # type-check → build → prerender per-route HTML + sitemap/robots → /dist
npm run preview  # serve the built /dist locally to sanity-check it
```

> **Troubleshooting — `vite: not found` during build.**
> This happens when the shell has `NODE_ENV=production`, which tells npm to skip
> `devDependencies` (Vite, Tailwind, TypeScript live there). The project ships an
> `.npmrc` (`omit=` / `include=dev`) that forces them to install anyway. If you still
> hit it, run: `npm install --include=dev`.

---

## The routes

| Route | Screen | What it shows |
| --- | --- | --- |
| `/` | **Multiverse** | Cinematic hero + all 8 universes floating; only AI/ML is enterable. |
| `/u/:universe` | **Galaxy map** | Galaxies as a constellation + a universe progress ring. |
| `/u/:universe/:galaxy` | **System map** | Solar systems shown as suns; locked/unlocked. |
| `/u/:universe/:galaxy/:system` | **Orbit map** | Planets on a visible curved path with a "you are here" beacon; the boss gates the next system. |
| `/planet/:id` | **Planet / lesson** | Glass content panel over a dimmed planet: intro → body → optional visual → quiz → task → complete (XP burst). |
| `/dashboard` | **Command deck** | Total XP, level/rank, streak, badge shelf, per‑universe progress, "continue", recent achievements, **reset progress**. |
| `/privacy` | **Privacy policy** | Prerendered legal page (content in [`src/lib/privacyContent.ts`](src/lib/privacyContent.ts)), linked in the footer — required for ads. |

Every map/lesson screen has a persistent **breadcrumb trail**, a **back‑to‑map**
control, and a collapsible **mini‑map** so the deep nesting never gets confusing.

---

## Data model — add content by editing ONE file

**Everything the app renders comes from [`src/data/content.ts`](src/data/content.ts).**
The UI is fully generic: statuses, XP, unlocks and progress are all *derived* from this
data. You never touch a component to add a lesson.

### The hierarchy (types in [`src/data/types.ts`](src/data/types.ts))

```
Universe            // a field, e.g. "AI & Machine Learning". Has an accent hue.
  └─ Galaxy         // a major topic, e.g. "Python". Can be comingSoon.
       └─ System    // a module, e.g. "Python basics".
            └─ Planet  // a single lesson / quiz / project / practice / boss.
```

### A Planet (task-first)

Learning here is **task-first**: a short intro + brief concept note, then one or more
**interactive `tasks`** (the main event), then an optional quiz as a secondary check.
XP is awarded only once every task is solved (correct answer, or self-confirmed for
build-it) **and** the quiz is passed.

```ts
{
  id: 'py-variables',        // GLOBALLY UNIQUE — this is the /planet/:id route
  name: 'Variables & data types',
  type: 'lesson',            // 'lesson' | 'quiz' | 'project' | 'practice' | 'boss'
  xp: 50,                    // lesson ~50, quiz ~75, project ~150, boss ~200
  estMinutes: 6,
  intro: 'A variable is a name that points at a value…',   // 1–2 sentences
  body: [                    // BRIEF concept note (not the main event)
    { kind: 'p', text: 'Paragraph. Inline `code` in backticks is styled.' },
    { kind: 'code', lang: 'python', code: 'name = "Ada"' },
    // also: { kind: 'h' }, { kind: 'callout' }, { kind: 'list', items: [...] }
  ],
  visual: { kind: 'cost-parabola', caption: '…' },   // OPTIONAL diagram (see below)
  tasks: [                   // THE MAIN EVENT — 1 task (bosses combine several)
    {
      id: 't1',
      kind: 'predict-output',          // see the 6 task kinds below
      title: 'Predict the output',
      prompt: 'Type exactly what it prints.',
      code: 'print("Ada", "is", 36)',
      answers: ['Ada is 36'],          // case/space tolerant matching
      hint: 'print() joins args with a space.',
      solution: 'It prints: Ada is 36.',
    },
  ],
  quiz: [                    // OPTIONAL secondary check, shown AFTER the task
    { id: 'q1', prompt: 'What type is 3.0?', options: ['int','float','str','bool'],
      answerIndex: 1, feedbackCorrect: 'Right — decimals are floats.',
      feedbackWrong: 'The decimal point makes it a float.' },
  ],
}
```

**The 6 task kinds** (all checked client-side — no code runner) — implemented in
[`src/components/TaskRunner.tsx`](src/components/TaskRunner.tsx), typed in
[`src/data/types.ts`](src/data/types.ts):

| `kind` | Learner does | Key fields |
| --- | --- | --- |
| `predict-output` | Types what the code prints | `code`, `answers[]` |
| `fill-blank` | Completes a line (typed, or `options`) | `code` (▢ marks the blank), `answers[]`, `options?` |
| `fix-bug` | Picks the correct fix | `code`, `options[]`, `answerIndex` |
| `reorder` | Arranges steps into order | `steps[]` (in the CORRECT order; the app shuffles) |
| `short-answer` | Types a free answer | `answers[]`, optional `code` (tiny dataset/snippet) |
| `build-it` | Ticks a requirements checklist + reveals a model solution | `requirements[]`, `solution` (model code), `starter?` |

Every task also has `hint` and `solution`, gives instant feedback, and allows retry.

### Rules the UI derives automatically (in [`src/lib/selectors.ts`](src/lib/selectors.ts))

- A **planet** unlocks when every earlier planet in its system is completed.
- A **boss** (the last planet of a system) unlocks when all planets before it are done.
- Clearing a **boss** unlocks the **next solar system**.
- Completing **all systems** in a galaxy unlocks the **next galaxy**.
- Status is one of `locked` / `available` / `current` / `completed`. The single global
  "next" planet is `current` (the pulsing beacon). Locked nodes are dimmed with a
  padlock and a "Complete X to unlock" tooltip; completed nodes get a gold ring + check.

### How to add things

- **Add a lesson:** add a `Planet` object to a `System.planets` array (with a unique
  `id`, a short `intro`, a brief `body`, and at least one entry in `tasks`). Put the boss
  last. Done — it appears on the orbit map and unlocks in order. Its cosmic look (planet
  palette + optional Saturn ring) comes automatically from its `type` (see
  [`src/lib/palette.ts`](src/lib/palette.ts)).
- **Add a module:** add a `System` to `Galaxy.systems`.
- **Add a topic:** add a `Galaxy` to `Universe.galaxies` (set `comingSoon: true` to show
  it locked with no content yet).
- **Activate another universe:** in `content.ts`, flip a coming‑soon universe's
  `active: true` and give it real `galaxies`. The Multiverse screen makes active
  universes clickable automatically.
- **Add a badge:** add a `BadgeDef` to the `badges` array — it's awarded when every
  planet id in its `requires` list is completed.
- **Add a diagram:** set `visual: { kind, caption }` on a planet, then implement that
  `kind` in [`src/components/Visual.tsx`](src/components/Visual.tsx). Current kinds:
  `train-test-split`, `features-labels`, `cost-parabola`, `gradient-descent`,
  `regression-line`.

### What's authored today

- **AI & Machine Learning** universe (violet/magenta accent) is the active one, with
  **all 8 galaxies fully playable**. Galaxies unlock in order (finish one to open the
  next):
  1. **Python** → *Python basics*, *Control flow & functions*, *Pythonic essentials*,
     *Python for data*.
  2. **Machine Learning** → *ML foundations*, *Regression*.
  3. **Deep Learning** → *Neural network basics* (neurons, ReLU, forward pass, backprop).
  4. **Natural Language Processing** → *Text to numbers* (tokens, bag-of-words,
     embeddings, classification).
  5. **Computer Vision** → *Pixels & filters* (pixels, convolution, edges, CNNs).
  6. **Reinforcement Learning** → *Agents & rewards* (the RL loop, explore/exploit,
     rewards, discounting).
  7. **MLOps** → *Ship it* (lifecycle, versioning, drift, CI/CD gates).
  8. **Generative AI** → *LLM foundations* (next-token prediction, temperature,
     prompting, RAG) — ends in the universe's final boss.
- The other **7 universes** render dimmed as "coming soon" on the Multiverse screen.

---

## Where state is stored

`localStorage` key **`tryatlabs.universe.v1`** (see
[`src/lib/storage.ts`](src/lib/storage.ts)). It holds completed planet ids, the
"continue" pointer, the daily streak, and an achievement history. XP, level, badges and
all unlock states are *computed* from the completed set — nothing derived is stored.
"Reset progress" (Dashboard) clears the key.

---

## Deploying `/dist` to Hostinger

The app is a static single-page app using **BrowserRouter**, so URLs are clean and
crawlable (e.g. `learn.tryatlabs.com/u/ai-ml/python`) — important for SEO. Because it's
client-side routed, the server must return `index.html` for every path; the included
**`public/.htaccess`** does exactly that on Apache/Hostinger (it's copied into `dist/` on
build).

1. **Build it locally:**
   ```bash
   npm run build
   ```
   This produces the **`dist/`** folder: `index.html`, `favicon.svg`, a hashed `assets/`
   folder, and **`.htaccess`** (the SPA rewrite — see the warning below).

2. **Open Hostinger → hPanel → Files → File Manager** (or use FTP, see below).

3. Go to the document root for your subdomain — for `learn.tryatlabs.com` this is usually
   **`public_html/learn`** (check *Websites → Subdomains*). The app must be served from
   the (sub)domain **root**, because `base` is `/` (see the base note below).

4. **Upload the _contents_ of `dist/`** into that folder — `index.html`, `favicon.svg`,
   the `assets/` folder, and **`.htaccess`** should sit *directly* in the web root, **not**
   inside a nested `dist/` folder. (Tip: zip the contents of `dist`, upload the zip, then
   "Extract" in File Manager — this reliably includes the dotfile.)

   > ⚠️ **`.htaccess` is a hidden dotfile.** In File Manager, turn on *Settings → Show
   > hidden files (dotfiles)* or it won't show up / upload. Without it, deep links like
   > `/u/ai-ml/python` will **404 on refresh**.

5. Visit **https://learn.tryatlabs.com** — you're live. Sanity check: open a lesson, then
   **refresh the page** — if it loads (not a 404), the `.htaccess` is working. To update
   later, rebuild and re-upload (replace `assets/`; filenames are content‑hashed so
   caching is safe).

**FTP alternative:** in hPanel → *Files → FTP Accounts*, grab host/user/password, connect
with FileZilla (enable *Server → Force showing hidden files*), and drop the contents of
`dist/` — **including `.htaccess`** — into the subdomain's root folder.

**Note on `base`:** `vite.config.ts` sets `base: '/'` (absolute paths), which BrowserRouter
needs so deep-link refreshes resolve their assets. This assumes serving from the
(sub)domain **root**. If you ever deploy into a **subfolder** (e.g. `tryatlabs.com/learn`),
change `base` to `'/learn/'` and rebuild.

---

## SEO & discoverability

`npm run build` prerenders a **static HTML file per route** (home, each universe / galaxy
/ system, and every planet — 47 pages today) with a unique `<title>`, meta description,
canonical URL, Open Graph tags and JSON-LD, plus the lesson text baked into the page so
search engines index **real content**, not an empty JS shell. It also writes
**`sitemap.xml`** and **`robots.txt`**. When the app boots, React replaces that content
with the interactive UI, and [`src/components/Seo.tsx`](src/components/Seo.tsx) keeps the
head tags in sync as you navigate.

- **Set your domain:** canonical / OG / sitemap URLs come from `SITE_URL` in
  [`src/lib/seo.ts`](src/lib/seo.ts) (currently `https://learn.tryatlabs.com`). Change it
  if you deploy elsewhere, then rebuild.
- **After the first deploy:** add the site to **Google Search Console** and submit
  `https://<your-domain>/sitemap.xml` so pages get crawled and indexed.
- Titles and descriptions are derived from your content in
  [`src/lib/seo.ts`](src/lib/seo.ts) — tune the wording there.
- **Structured data:** every interior page ships JSON-LD — `Course` / `LearningResource`
  plus a `BreadcrumbList` — so Google can show rich, breadcrumbed results.
- **Social image:** `public/og-image.svg` is used for Open Graph / Twitter cards. Google
  ranking doesn't use it, but Facebook/Twitter render PNG/JPG most reliably — export a
  1200×630 `og-image.png` and point `OG_IMAGE` (in `src/lib/seo.ts`) at it for perfect
  share previews.

---

## Ads & monetization

The site is free, funded by ads — fully wired but **off by default** until you have an
approved account. Everything lives in [`src/lib/ads.ts`](src/lib/ads.ts).

**To switch ads on (Google AdSense):**
1. Get an approved AdSense account (it needs a live site + a privacy policy — already built
   at [`/privacy`](src/routes/Privacy.tsx)).
2. In `src/lib/ads.ts`: set `ADS_CLIENT` to your `ca-pub-…` publisher id, put your real
   ad-unit ids in `AD_SLOTS`, and set `ADS_ENABLED = true`.
3. Rebuild + redeploy. The AdSense script loads only after a visitor accepts the
   cookie-consent banner; the [`<AdSlot>`](src/components/AdSlot.tsx) placements (dashboard +
   lesson pages) then render real ads. Until enabled, they show a labelled placeholder in
   dev and nothing in production.

**Consent & privacy:**
- A lightweight consent banner ([`ConsentBanner`](src/components/ConsentBanner.tsx)) gates
  ad loading; the choice is stored in `localStorage`.
- Set your contact email via `PRIVACY_CONTACT` in
  [`src/lib/privacyContent.ts`](src/lib/privacyContent.ts).
- ⚠️ For **EEA/UK** traffic, AdSense requires a **Google-certified CMP**. The built-in banner
  is a simple starter — enable Google's consent management or a certified CMP before serving
  personalised ads in those regions.

**Faster alternative:** affiliate links (relevant courses/books) have no approval gate and
can earn while your search traffic grows.

---

## Accessibility & performance

- **Respects `prefers-reduced-motion`:** the starfield, orbital rotation, beacons and
  warp transitions fall back to a calm, static presentation.
- Animations are transform/opacity based to stay smooth (~60fps).
- Fully responsive; the orbit path and constellations reflow for mobile.

## Project structure

```
src/
  data/
    types.ts        # the content model (Universe → Galaxy → System → Planet)
    content.ts      # ★ the single source of truth — edit this to add content
  lib/
    selectors.ts    # pure derivation: status, unlocks, XP, level, badges, progress
    storage.ts      # localStorage load/save + streak logic
    ProgressContext.tsx  # React provider + useProgress() hook
  components/        # Starfield, Sphere, MapNode, ProgressRing, XPBurst, Quiz, etc.
  routes/            # the 6 screens (+ NotFound)
    seo.ts          # per-route <title>/description/canonical (shared with prerender)
  components/        # Seo.tsx (head sync), Starfield, MapNode, XPBurst, Quiz, etc.
  prerender/         # build-time: content → crawlable HTML + JSON-LD per route
  App.tsx            # router + animated route transitions
  main.tsx           # entry (BrowserRouter + ProgressProvider)
public/
  .htaccess          # SPA rewrite (deep links) + caching — copied into dist/ on build
scripts/
  prerender.mjs      # writes per-route index.html + sitemap.xml + robots.txt into dist/
```

## Out of scope (by design)

No backend, login, real certificates, leaderboard, AI tutor, payments, admin panel,
Three.js/WebGL 3D, or sound.
