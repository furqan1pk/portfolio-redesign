# Portfolio Master Plan — Furqan Arshad

A backlog of everything missing from the portfolio + GitHub presence to convert "ML hiring manager glances at your résumé" into "ML hiring manager fast-tracks you to phone screen."

Each task is **self-contained** — copy the prompt block into a fresh Claude session and it should be enough context to execute.

> **Status as of 2026-05-23:** The portfolio is now a one-page site at https://furqan1pk.github.io/ with a `PrismaHero` ("Furqan*" cinematic video) over a sage-accented one-pager (Lede, Metrics, CostStudy, Work, Publications, Experience, Contact). Other routes that exist: `/writing/` (6 posts), `/writing/[slug]/`, `/resume/`, `/uses/`, `/now/`, and `/projects/[slug]/` (neuro-judge, aiden-risk, ml-job-agent). The standalone `/publications/`, `/projects/` index, and `/about/` routes no longer exist — publications are now the `#publications` anchor on the home page; projects live in the Work section. Most of the original tasks shipped; remaining items are marked **Pending** below.

---

## Part 1 — The thesis your site needs to project

Right now the site says: "I'm an ML scientist and here are my jobs." That's interchangeable with 2,000 other portfolios.

What it should say in three seconds:

> **"I make GenAI systems cheap and reliable in production. I ship fast with AI tools and write about what I learn."**

That's the differentiator. Three pillars hold it up:

1. **Production GenAI economics** — your 96% / $288K story is rare. Most candidates can train a model; few have shipped one *and* made it cheap. Lead with this.
2. **Multi-domain technical breadth** — neural decoding + GenAI + AR/VR is a moat for healthtech / BCI / applied research roles. Don't bury it.
3. **Vibe-coding velocity** — you ship side projects fast (`neuro-judge`, `aiden-risk`, `ml-job-agent`, `job-apply`, `truemind` all in ~8 weeks). For AI-native companies (Anthropic, Vercel, Cursor, Replit, Lovable, etc.) this is *more* hireable than a 12-month side project, not less. Frame it deliberately.

Every page, hero, and CTA should reinforce one of those three pillars. If a section reinforces none of them, cut it.

---

## Part 2 — Target information architecture

**Shipped (2026-05).** The architecture diverged from the original plan into a one-pager + supporting routes. Current state:

```
/                    PrismaHero + one-pager (Lede, Metrics, CostStudy, Work,
                     Publications, Experience, Contact). Replaces the
                     originally-planned /publications, /projects index, and /about.
/projects/[slug]     Case studies (neuro-judge, aiden-risk, ml-job-agent).
/writing             Blog index.
/writing/[slug]      MDX post (6 posts shipped).
/uses                Tools / hardware / dev setup.
/now                 What I'm working on right now.
/resume              Embedded resume PDF.
```

Routes intentionally NOT built (or removed): `/projects` index (Work section on home page replaces it), `/publications` (now the `#publications` anchor on the home page), `/about` (being deleted now).

What was deleted: empty Blog placeholder, public phone number, `/v2` route (kept on disk as `_v2` so Next.js ignores it).

---

## Part 3 — Content gaps (what to write)

**All 5 blog posts shipped (May 2026).** Live at `content/writing/*.mdx`.

| # | Title | Pillar | Status | File |
|---|---|---|---|---|
| 1 | I cut LLM eval cost 96% by changing my unit of reasoning | 1 | **Shipped** | `content/writing/llm-eval-cost-reduction.mdx` |
| 2 | Vibe coding five projects in eight weeks: a working method | 3 | **Shipped** | `content/writing/vibe-coding-method.mdx` |
| 3 | `neuro-judge`: building an LLM-as-Judge framework you can actually trust | 1 | **Shipped** | `content/writing/neuro-judge.mdx` |
| 4 | What 100+ neural recordings taught me about feature engineering | 2 | **Shipped** | `content/writing/neural-spike-feature-engineering.mdx` |
| 5 | How I made a job-search agent score 200 jobs for under $0.50 | 1 + 3 | **Shipped** | `content/writing/ml-job-agent.mdx` |

Stretch (still pending): a 6th post on **how you use Claude Code for vibe coding** — your `.claude/` setup, hooks, custom agents, what works, what doesn't. This is exactly the kind of post AI-tooling companies are screening for in 2026.

---

## Part 4 — Subtasks (give these to Claude)

Each subtask is a self-contained unit of work with a copy-pasteable prompt. Work through them in order — earlier tasks unblock later ones.

---

### Task 1 — Update GitHub profile README

**Status: Shipped (May 2026).** Profile README rewritten and live at github.com/furqan1pk. Prompt kept below for reference.

**Why:** Your profile bio says you're at UC Davis. You've been at Wayfair for 8 months. Recruiters Google your name and land here first.

**Files affected:** `furqan1pk/furqan1pk` repo, `README.md`

**Prompt:**

```
You are updating my GitHub profile README at https://github.com/furqan1pk/furqan1pk
(this is the special profile repo whose README renders on my profile page).

Current state: it's outdated. It says I'm at UC Davis and previously at "META Innovation
Lab." That's wrong on both counts — I've been at Wayfair as ML Scientist II since Oct
2024, and the Lahore role was at "Facebook Innovation Lab" (a Lahore-based org, not Meta).

Rewrite the README so it:
1. Opens with a one-line technical thesis: "I make GenAI systems cheap and reliable in
   production." (Or your suggested variant — keep it under 12 words.)
2. Says I'm currently ML Scientist II at Wayfair (Oct 2024 – Present), shipping LLM
   evaluation, image-eval, and review-classification pipelines.
3. Names my three pillars: GenAI cost optimization, neural decoding / BMI, and
   vibe-coding side projects.
4. Pins three side projects worth seeing: neuro-judge (LLM-as-Judge framework),
   aiden-risk (multi-agent insurance assistant), ml-job-agent (Claude batch job-scoring).
5. Has clean shield badges for the actual stack I use day to day: Python, PyTorch,
   FastAPI, Anthropic, GCP, Docker. Drop Java, Unreal Engine, and Django from the
   current badge list — they're stale signal.
6. Ends with how to reach me: email + LinkedIn + portfolio link. No phone number.

Do NOT include "Open to opportunities" or any status banner — those date the README
the moment my situation changes. Keep it static-friendly.

Write it as a single README.md. Use GitHub-flavored markdown. No emojis except 👋 once
in the greeting if you must. No "fun fact" about photography.

Output the full README.md content, ready to paste.
```

**Acceptance:** Recruiter who lands on github.com/furqan1pk in 2026 sees current role, current stack, and clicks through to a pinned repo.

---

### Task 2 — Repin GitHub repos

**Status: Pending.** Manual GitHub UI action — not yet confirmed done. Verify the 6 pins listed below are in place at github.com/furqan1pk.

**Why:** Your current pins make you look like a stats student, not an MLS II. Best work is unpinned.

**Files affected:** None (manual GitHub UI action)

**Prompt:** None needed — this is manual. Go to `github.com/furqan1pk` → "Customize your pins" and pin exactly:

1. `neuro-judge` (LLM-as-Judge framework — your strongest artifact)
2. `aiden-risk` (multi-agent system, real architecture)
3. `ml-job-agent` (clean README, ships value, demonstrates batch optimization mindset)
4. `job-apply` (pragmatic LLM + Playwright hybrid — shows engineering judgment)
5. `MigrainePrediction` (only after Task 13 cleans it up)
6. `furqan1pk.github.io` OR `truemind` (showcase frontend chops)

**Unpin** these immediately: `STA-220-...`, `Algorithm`, `Sexual-Harassment-Awareness-...`, `youtube_subscriptions` (it's not your repo!), `Gender-disparities-in-...`.

**Acceptance:** Pinned grid contains only repos that map to a résumé bullet or a side-project narrative.

---

### Task 3 — Strip the live portfolio of dead weight

**Status: Shipped (May 2026).** Empty Blog section removed, phone number scrubbed, `/v2` archived as `_v2` (Next ignores leading-underscore dirs). The home page was later rebuilt as a one-pager, replacing the original component set entirely.

**Why:** Empty "upcoming" blog posts and a placeholder /v2 route make the site read as provisional.

**Files affected:**
- `portfolio-next/src/components/Blog.tsx`
- `portfolio-next/src/app/page.tsx`
- `portfolio-next/src/app/v2/` (decide: delete or document)
- `portfolio-next/src/components/HeroSection.tsx` (phone reference if any)
- `portfolio-next/src/components/Contact.tsx` (phone number)

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

I need to strip dead weight from my live portfolio. Three things to remove:

1. The Blog section currently lists three "Upcoming" blog posts. Either render real
   posts (we don't have any yet) or remove the section entirely. Remove it for now —
   it'll come back in Task 6. Open src/components/Blog.tsx, see how it's structured,
   then remove the Blog component import and usage from src/app/page.tsx. Don't delete
   Blog.tsx itself — leave the file, just unimport it. We'll repurpose it.

2. The phone number is exposed in src/components/Contact.tsx (and possibly HeroSection
   or other components). Search the entire src/ tree for "279" or "386-8580" and
   remove the phone-number row. Replace with a LinkedIn DM link if there isn't one
   already.

3. The /v2 route at src/app/v2/ — check git log to see when it was added and what's
   there. If it's an unfinished design experiment, move the directory to
   src/app/v2_archive/ so it's still in source but not built (or rename to _v2 — Next
   ignores leading underscore folders). Don't just delete; the user might still want
   to reference it.

Report back the diff summary: which files changed and why. Do not commit or push.
```

**Acceptance:** Public site no longer shows "Upcoming" blog tiles, phone number, or `/v2` route.

---

### Task 4 — Deploy the new Prisma hero to production

**Status: Shipped (May 2026).** PrismaHero is live at https://furqan1pk.github.io/. Deploy now runs via `scripts/deploy.sh` (see Task 20).

**Why:** We built it locally; the live site still has the old Ferrari hero. Recruiters who clicked the résumé link today saw the old version.

**Files affected:**
- `portfolio-next/` (build)
- `furqan1pk.github.io/` (deploy target)

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github.

I need to deploy my updated Next.js portfolio (in ./portfolio-next/) to my GitHub
Pages repo (in ./furqan1pk.github.io/).

The portfolio is configured for static export — `next.config.ts` has
`output: "export"` and `trailingSlash: true`, which writes a static site to
./portfolio-next/out/.

Steps:
1. Read portfolio-next/next.config.ts to confirm output: "export" is set.
2. cd into portfolio-next/. Run `npm run build`. Capture and report any warnings or
   errors. If the build fails, stop and report the failure — DO NOT attempt to fix it
   without my input.
3. Once the build succeeds, the static site is in portfolio-next/out/.
4. cd into ../furqan1pk.github.io/. Inspect what files are there. Show me which files
   are tracked by git (git ls-files | head).
5. Confirm with me before continuing. We need to wipe the old build artifacts and
   replace with the new ones, but keep `.git/`, `.nojekyll`, `CODE_OF_CONDUCT.md`,
   `LICENSE`, `README.md`. Do NOT delete those.
6. After my confirmation, sync the new build into the Pages repo (rsync-style or
   manual rm + cp). Show me `git status` after.
7. Stop before committing. Show me the staged diff summary so I can sanity-check
   before pushing.

Treat the Pages repo as production. No --force pushes. No skipping hooks.
```

**Acceptance:** `https://furqan1pk.github.io/` loads the new Prisma hero.

---

### Task 5 — Add a `/writing` route with MDX support

**Status: Shipped (May 2026).** `/writing` index + `/writing/[slug]` MDX pipeline live; 6 posts in `content/writing/`.

**Why:** A blog is the single highest-leverage surface for an ML candidate. Having a working route (even with one post) signals you publish.

**Files affected:**
- `portfolio-next/src/app/writing/`
- `portfolio-next/src/app/writing/[slug]/`
- `portfolio-next/content/writing/` (new dir, MDX files)
- `portfolio-next/package.json` (new deps)

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

This is a Next.js 16 App Router + TypeScript + Tailwind v4 project with
output: "export" (static export). IMPORTANT: read node_modules/next/dist/docs/ before
making changes — Next 16 has breaking changes from Next 14/15.

I want to add a `/writing` blog with MDX content. Architecture:

- Posts live in content/writing/*.mdx with frontmatter (title, slug, date,
  description, category, draft).
- /writing renders an index of published posts (newest first), grouped or filterable
  by category (Vibe Coding, ML Systems, Neuroscience).
- /writing/[slug] renders the post.
- Static export must continue to work — generateStaticParams for the [slug] route.

Stack choices:
- Use @next/mdx or contentlayer-style file reading. Pick whichever works cleanly with
  Next 16 static export. Justify the choice in 2 lines.
- Use gray-matter for frontmatter parsing.
- Tailwind v4 prose plugin for typography (or hand-roll a `.prose` class — your call,
  pick the one that takes less config).
- No client-side fetching for posts. They're known at build time.

Visual style: match the existing site (dark navy bg #0c0e1a, cream accent for
links, Inter font already loaded in layout.tsx). Body text generous (max-w-prose),
~18px, line-height 1.7.

Create:
1. content/writing/_template.mdx — a frontmatter template, with comments showing
   each field.
2. content/writing/hello.mdx — a single placeholder post titled "Notes from the lab"
   with one paragraph of lorem-ish content. This proves the pipeline works.
3. src/app/writing/page.tsx — the index. Lists posts sorted by date desc. Skip drafts.
4. src/app/writing/[slug]/page.tsx — the post page with generateStaticParams.
5. src/lib/posts.ts — utility for reading posts at build time.

Wire the /writing route into the homepage nav (the new PrismaHero in
src/components/ui/prisma-hero.tsx already has a navItems array — add { label:
"Writing", href: "/writing" } to it).

Run `npm run build` when done and confirm the export still works. Report any deps
you added.

Do NOT add features beyond this. No tags, no search, no RSS yet — those are later
tasks.
```

**Acceptance:** `npm run build` succeeds and `out/writing/index.html` + `out/writing/hello/index.html` exist.

---

### Task 6 — Write Blog Post 1: "I cut LLM eval cost 96% by changing my unit of reasoning"

**Status: Shipped (May 2026).** Live at `/writing/llm-eval-cost-reduction/`.

**Why:** This post anchors Pillar 1. Even scrubbed of Wayfair specifics, the conceptual move (whole-product reasoning vs tag-batch) is publishable and uniquely yours.

**Files affected:** `portfolio-next/content/writing/llm-eval-cost-reduction.mdx`

**Prompt:**

```
Write a 900-1200 word blog post for my portfolio at content/writing/llm-eval-cost-
reduction.mdx.

Context: I work on production GenAI at a large e-commerce company. I re-architected
a product-tag validation pipeline. The old approach validated tags one-batch-at-a-
time (a "tag-batch prompting" pattern — send the LLM batches of attribute-value
pairs to validate). The new approach reasons over the whole product at once — instead
of asking "is this 'color: blue' tag correct?" 50 times in 50 batches, you give the
LLM the whole product (title, description, image, all current tags) once and let it
output structured corrections for everything in one pass.

The result: 96% cost reduction, while OUTPERFORMING the production baseline on
accuracy. We won an internal hackathon for it.

Constraints:
- Don't name my employer or any specific product domain. Use "a large catalog
  e-commerce company" or just "we." This post needs to be safe to publish.
- Don't reproduce internal architecture diagrams. The post is about the conceptual
  insight, not the implementation details.
- Frontmatter:
  title: "I cut LLM eval cost 96% by changing my unit of reasoning"
  slug: "llm-eval-cost-reduction"
  date: "2026-05-12"
  description: "Why batching at the wrong granularity is the most expensive mistake
  in LLM pipelines."
  category: "ML Systems"
  draft: false

Structure I want:
1. Hook: open with the cost number and the surprise (we expected accuracy to drop —
   it improved).
2. The setup: what tag-batch prompting looks like and why it seems efficient at first.
3. The actual cost model: tokens per batch × number of batches × calls. Walk through
   why this multiplies fast.
4. The reframe: "unit of reasoning" — instead of asking the model to make many small
   judgments, let it make one judgment with full context. Reference the principle
   that LLMs are better at one rich question than many narrow ones.
5. The numbers: cost down 96%, accuracy up (give a vague 5-7% if you need a number,
   not a real one). Hackathon recognition mentioned in passing.
6. Generalization: when does this pattern apply (long, structured-output tasks
   over rich context) vs not apply (short, latency-sensitive classification).
7. Close with a one-liner I can use as a pull quote.

Voice: confident but not preachy. Technical specificity matters more than brand
voice — write like a senior IC sharing a lesson, not a thought-leader pitching.

No headings deeper than h2. No bullet lists longer than 5 items. Use prose where
possible.

Output the full MDX file ready to commit.
```

**Acceptance:** A post exists, renders at `/writing/llm-eval-cost-reduction`, links from `/writing` index, and reads like a senior ML engineer wrote it.

---

### Task 7 — Write Blog Post 2: "Vibe coding five projects in eight weeks"

**Status: Shipped (May 2026).** Live at `/writing/vibe-coding-method/`.

**Why:** This is your Pillar 3 anchor. AI-native companies (Anthropic, Vercel, Cursor) explicitly screen for candidates who use AI tools well. Most ML candidates don't talk about this; you'll stand out.

**Files affected:** `portfolio-next/content/writing/vibe-coding-method.mdx`

**Prompt:**

```
Write a 1000-1400 word blog post at content/writing/vibe-coding-method.mdx about my
working method for shipping side projects fast with AI tools.

Background facts to weave in:
- In ~8 weeks I shipped: neuro-judge (an LLM-as-Judge Python package), aiden-risk
  (a multi-agent insurance assistant with FastAPI backend + frontend), ml-job-agent
  (Claude batch job-scoring → Excel output), job-apply (Playwright + Gemini ATS
  automation), and a couple of portfolio sites for friends.
- I'm an ML Scientist by day, so this is evening / weekend output.
- I primarily use Claude Code (Anthropic's CLI agent) and sometimes Cursor.
- The pattern is: spec the project in plain English in a CLAUDE.md, let Claude
  scaffold, then iterate by running it and feeding errors back.

Frontmatter:
  title: "Vibe coding five projects in eight weeks"
  slug: "vibe-coding-method"
  date: "2026-05-19"
  description: "How I ship complete side projects on weeknights, and what I had to
  unlearn from a decade of writing code by hand."
  category: "Vibe Coding"
  draft: false

Structure:
1. The output: list the 5 projects with one-line descriptions and links to GitHub.
2. The shift: I used to write code by hand. Now I supervise. The hard part isn't
   prompting; it's deciding what to build.
3. The method (the meat of the post — give it most of the words):
   - Project 0: write a CLAUDE.md / AGENTS.md with the goal, constraints, and stack.
     Show a 5-line example.
   - Iteration loop: spec → scaffold → run → fix → ship. Don't review every line.
   - When to stop the AI: any time it suggests adding a flag/option/abstraction
     "for flexibility," push back. Vibe-coded projects rot fast if you let them
     accumulate scaffolding.
   - Tools: which I reach for (Claude Code for project work; Cursor for fast
     edits; Anthropic API directly for prototypes).
4. What I had to unlearn: code review instincts (don't read every line),
   completionism (ship at 80%), file-by-file thinking (work in features, not files).
5. What I still do by hand: prompt engineering for production (where every dollar
   matters), hard math, anything where I need to deeply understand the artifact.
6. The honest downsides: dependency drift, occasional broken edge cases, code I
   don't understand if I haven't read it. How I mitigate.
7. A practical close: the metric I care about is whether I'd have shipped it
   without AI. For four of the five projects, no.

Voice: practical. Don't sell vibe coding to skeptics — write to people who already
use these tools and want to get better at it. Cite specific tool behaviors (e.g.
"Claude Code's TodoWrite is useful for keeping multi-file edits coherent").

No deep technical detail on any one project — link out to the project READMEs.

Output the full MDX file.
```

**Acceptance:** Post is interesting to read, links to all 5 GitHub repos, and could be shared on Hacker News without embarrassment.

---

### Task 8 — Write Blog Post 3: neuro-judge case study

**Status: Shipped (May 2026).** Live at `/writing/neuro-judge/`.

**Why:** Backs up the LLMaaJ résumé bullet with a public artifact + walkthrough.

**Files affected:** `portfolio-next/content/writing/neuro-judge.mdx`

**Prompt:**

```
Write a 1000-word case study at content/writing/neuro-judge.mdx for my open-source
project neuro-judge (https://github.com/furqan1pk/neuro-judge).

Read the repo's README first to understand current capabilities. The repo is a
Python package: pip install neuro-judge, has a CLI (neuro-judge run --config
eval.yaml) and a Python API (Evaluator class), supports multiple judge models
(Claude, GPT-4o), multiple criteria, generates HTML reports with radar charts.

Frontmatter:
  title: "neuro-judge: an LLM-as-Judge framework you can actually trust"
  slug: "neuro-judge"
  date: "2026-05-26"
  description: "What I learned building an evaluation framework after running
  thousands of LLM evaluations in production."
  category: "ML Systems"
  draft: false

Structure:
1. Why LLM-as-Judge: 3 lines on what it is and why production teams need it (the
   classic "we don't have human-labeled ground truth so we use a model to judge").
2. What's wrong with most LLM-as-Judge implementations: single judge (no consensus),
   no cost tracking, no reproducibility (re-running gives different scores), no
   reporting.
3. neuro-judge in 60 seconds: the install, init, run flow from the README.
4. Three design decisions that mattered:
   - Multi-judge consensus (default mean across 2+ judges; users can configure).
   - Cost is first-class: every run reports tokens + dollars per criterion.
   - Reports are HTML, not JSON dumps, because evaluating an eval framework is a
     human task.
5. What's still missing: pairwise preference scoring, human-in-the-loop
   correction loop, eval-of-evals. Roadmap-style.
6. Close: link to the repo, link to install command, ask for issues/PRs.

Use code blocks where the README has them. Don't invent features that aren't there.

Output the full MDX file.
```

**Acceptance:** Post is accurate to the repo's actual feature set; could be shared on Twitter alongside the repo without contradiction.

---

### Task 9 — Write Blog Post 4: neuroscience x feature engineering

**Status: Shipped (May 2026).** Live at `/writing/neural-spike-feature-engineering/`.

**Why:** Pillar 2 anchor. Differentiates you from generic ML candidates and substantiates the BCI claim.

**Files affected:** `portfolio-next/content/writing/neural-spike-feature-engineering.mdx`

**Prompt:**

```
Write an 800-1100 word post at content/writing/neural-spike-feature-engineering.mdx
about lessons from my neural decoding work that transfer to mainstream ML feature
engineering.

Background: I worked at the Moxon Neurorobotics Lab at UC Davis (Jul 2023 - Sep
2024). Built Python pipelines for preprocessing, feature extraction, PCA, and PSTH
(peri-stimulus time histogram) analysis on neural spike-train data across 100+
recording conditions. The project was on brain-machine interfaces — decoding motor
intent from cortical recordings.

Frontmatter:
  title: "What 100 neural recordings taught me about feature engineering"
  slug: "neural-spike-feature-engineering"
  date: "2026-06-02"
  description: "Decoding motor intent from spike trains is just time-series ML with
  weirder windows. Here's what transferred."
  category: "Neuroscience"
  draft: false

Structure:
1. Setup: what neural decoding actually is. Spike trains = time-series of binary
   events. Goal: predict behavior (movement direction, etc.) from spikes. 4-5 lines.
2. Three ideas that transferred straight to my GenAI work:
   - **The right window matters more than the right model.** PSTH analysis taught me
     to choose temporal binning before model architecture. In LLM evals, this maps
     to: choose the right unit of context before tweaking the prompt.
   - **PCA is a sanity check, not a feature.** Most teams use dimensionality
     reduction wrong (compressing features they should drop). I now use PCA as a
     "is there signal here at all?" diagnostic before training.
   - **Multi-session generalization is the real eval.** A model that decodes one
     subject doesn't generalize to another. Same lesson holds for LLM-as-Judge:
     evaluate across multiple data slices or you're overfitting to your favorite
     examples.
3. What didn't transfer: the actual architecture (LSTMs vs Transformers vs anything
   modern is a separate conversation; the *features* were the lesson).
4. Close: feature engineering is back in fashion in the LLM era — just at a
   different layer (what context you give the model). The lessons from neuroscience
   are mostly about what to pay attention to, not what to compute.

Voice: technical but not academic. No equations. Link to the public Moxon Lab
website if I have it (search for "Moxon Lab UC Davis" and use whatever's public).
Mention I have a thesis or paper in progress only if true — don't invent
publications.

Output the full MDX file.
```

**Acceptance:** Post is technical enough that a neuroscience person doesn't cringe, but accessible enough for an ML hiring manager to follow.

---

### Task 10 — Write Blog Post 5: ml-job-agent walkthrough

**Status: Shipped (May 2026).** Live at `/writing/ml-job-agent/`.

**Why:** Pillar 1 + 3. Demonstrates cost discipline + vibe-coded delivery.

**Files affected:** `portfolio-next/content/writing/ml-job-agent.mdx`

**Prompt:**

```
Write a 700-900 word post at content/writing/ml-job-agent.mdx about my ml-job-agent
side project (https://github.com/furqan1pk/ml-job-agent).

Read that repo's README. It scrapes ML jobs from LinkedIn/Indeed/Greenhouse/Lever via
Apify, batch-scores each job against my resume using Claude (8 jobs per API call to
amortize cost), outputs a color-coded Excel with fit scores and a "top-10 apply now"
sheet.

Frontmatter:
  title: "Scoring 200 ML jobs against my resume for 30 cents"
  slug: "ml-job-agent"
  date: "2026-06-09"
  description: "A practical walkthrough of using batch inference to make a Claude-
  powered tool actually cheap."
  category: "Vibe Coding"
  draft: false

Structure:
1. The problem: I'm an ML scientist looking for senior IC roles. There are too many
   listings to read by hand and most don't fit.
2. The naive approach: one API call per job × 200 jobs = expensive and slow.
3. The batch approach: 8 jobs per call × ~25 calls = ~$0.30 total. Show a cost
   table that makes the savings concrete.
4. Why batching works for this task specifically: scoring is a "look at this
   structured input, return scores" task, not a generative one. The model has no
   trouble producing 8 independent scores in one response.
5. What I wouldn't batch: anything where each output depends on the previous one
   (chains, agents). Anything latency-sensitive.
6. Output design: explain why I chose Excel over a web app (ergonomics: I sort and
   filter by fit score in 5 seconds). Anti-pattern: building a UI for tools you'll
   only use yourself.
7. Close: link to the repo. Note that the same batching pattern is what saved 96%
   on my Wayfair pipeline — link to Blog Post 1.

Voice: pragmatic. This is a "here's a thing I built and what I learned" post, not a
manifesto.

Output the full MDX file.
```

**Acceptance:** Post explains the cost-batching insight clearly enough that a reader could apply it to their own Claude-powered tool.

---

### Task 11 — Add a `/uses` page

**Status: Shipped (May 2026).** Live at `/uses/`. Note: the home page no longer uses the original PrismaHero nav structure with a `navItems` array — nav was reworked alongside the one-pager build, so the "place between Skills and Contact" instruction below is obsolete.

**Why:** Lightweight, on-trend (lots of senior engineers have these), strong vibe-coding signal.

**Files affected:** `portfolio-next/src/app/uses/page.tsx`

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

Create src/app/uses/page.tsx — a simple page that lists my dev setup, AI tools, and
hardware. This is a /uses page (the genre — see uses.tech for examples).

Sections:
- Editor / IDE: VS Code, with the AI tooling stack on top (Claude Code, Cursor when
  I want inline edits, GitHub Copilot if applicable — leave a "fill in" comment for
  me to confirm)
- Languages I default to: Python (PyTorch, FastAPI), TypeScript (Next.js, React)
- AI tools: Claude (primary daily driver — Sonnet 4.6 for most work, Opus 4.7 for
  hard reasoning), occasional GPT for breadth, Anthropic API for prototypes
- ML stack: PyTorch, Hugging Face Transformers, Arize for monitoring (matches resume)
- Infra: Docker, GCP, BigQuery, Kafka (matches resume)
- Hardware: leave a placeholder line — "Mac (fill in your model) + (monitor)"
- Note pad / writing: Obsidian or Notion or whatever — leave a placeholder.

Style:
- Match the existing site's dark theme.
- Use a left-aligned definition-list layout: section heading, then a 2-column
  layout with tool name and 1-line description.
- Add a footer line: "Last updated 2026-05-XX" with today's date as a string.

This is a "use client" page only if needed (it shouldn't need to be — pure static
content). Static export must keep working.

Add the /uses route to the PrismaHero nav in src/components/ui/prisma-hero.tsx as a
new navItem { label: "Uses", href: "/uses" }. Place it between "Skills" and
"Contact".

Output the full page.tsx and the diff for prisma-hero.tsx.
```

**Acceptance:** `/uses` renders, listed in the nav, looks consistent with the rest of the site.

---

### Task 12 — Add a `/now` page

**Status: Shipped (May 2026).** Live at `/now/`, source at `content/now.md`.

**Why:** "Now" pages (nownownow.com) are a tiny but resonant signal of being currently active. Single-source-of-truth markdown means it's trivial to keep updated.

**Files affected:** `portfolio-next/content/now.md`, `portfolio-next/src/app/now/page.tsx`

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

Create a /now page following the convention from nownownow.com. It's a single page
that says what I'm working on RIGHT NOW (this month).

Implementation:
1. Create content/now.md — the source of truth. Markdown frontmatter:
     date: "2026-05-07" (today, in ISO format)
   Body content (these are placeholders — leave them as-is so I edit them later):

     # What I'm working on now

     **At work:** Production GenAI eval and image-classification pipelines at Wayfair.

     **Side projects:**
     - neuro-judge — extending it with pairwise judging.
     - aiden-risk — pushing it to a real demo.
     - This portfolio — adding writing and case studies.

     **Reading:** [whatever I'm reading]

     **Looking to talk to:** ML hiring managers at AI-native companies, anyone
     working on LLM evaluation at scale.

     _Updated 2026-05-07. Inspired by Derek Sivers' /now page._

2. Create src/app/now/page.tsx — reads content/now.md at build time using gray-
   matter (which is already a dep from Task 5) and renders the markdown. Use the
   same MDX/markdown rendering helpers from Task 5 if reasonable.

3. Add /now to the PrismaHero nav as { label: "Now", href: "/now" }. Place it
   right before "Contact".

Static export must still work.

Output the full now.md, the page.tsx, and the prisma-hero.tsx diff.
```

**Acceptance:** `/now` renders the markdown content. Updating `content/now.md` and rebuilding updates the page.

---

### Task 13 — Clean up the MigrainePrediction repo

**Status: Shipped (May 2026).** Repo cleaned: renames, .gitignore, nbstripout pass, README typo fixed, Results + Quick start sections added.

**Why:** It's pinned (or about to be pinned). Right now it's hurting the impression: 61 MB, duplicate filenames, committed checkpoints, typos.

**Files affected:** `furqan1pk/MigrainePrediction` repo

**Prompt:**

```
Working in the MigrainePrediction repo (https://github.com/furqan1pk/MigrainePrediction
— clone it locally first if not already cloned).

This repo is bloated and has hygiene issues that make it look unprofessional. Clean
it up:

1. Rename files with the duplicated extension. Run:
     git ls-files | grep "\.ipynb\.ipynb$"
   For each match, rename it to remove the duplicated suffix
   (e.g. "01_Preprocessing_Data.ipynb.ipynb" → "01_Preprocessing_Data.ipynb"). Use
   `git mv`.

2. Add a .gitignore that excludes:
     .ipynb_checkpoints/
     __pycache__/
     *.pyc
     .DS_Store
     .env
   Then run `git rm -r --cached .ipynb_checkpoints` and any other tracked files now
   matching the gitignore.

3. Strip notebook outputs from all .ipynb files using nbstripout (install if needed).
   This will dramatically reduce repo size. Verify with `du -sh .git` before / after.

4. Fix the README typo "wearable sesnor" → "wearable sensor". Also update the
   description in the GitHub repo metadata (gh repo edit --description "...") to
   match.

5. Add a "Results" section to the README near the top (before "Setup"). Include:
   - Final model accuracy on held-out subjects (use the real number if available;
     if not, leave a clearly-marked TODO).
   - The Empatica E4 sensor channels used.
   - One sentence on the dataset size.
6. Add a "Quick start" section showing the exact 3 notebooks to run end-to-end for
   someone reproducing the work. Right now the README lists 12 notebooks with no
   indication of order.

Show me the full diff before committing. Stop before pushing to remote — I'll review.

Do NOT run git push. Do NOT skip hooks.
```

**Acceptance:** Repo is under 5 MB, no checkpoint files tracked, README has a clear narrative path, no typos.

---

### Task 14 — Add a benchmark + architecture diagram to neuro-judge

**Status: Shipped (May 2026).** neuro-judge README polished with the benchmark/architecture additions.

**Why:** It's your strongest artifact and it's about to be your main pinned repo. Make the README convince a skeptical reader in 30 seconds.

**Files affected:** `furqan1pk/neuro-judge` repo

**Prompt:**

```
Working in the neuro-judge repo (https://github.com/furqan1pk/neuro-judge).

The README is good but missing two things that hiring managers look for:

1. A benchmark table near the top showing real numbers. Add:
   - Number of evaluations supported (configurable, but show a realistic range)
   - Cost per 1000 evaluations across the supported judges (Claude Sonnet 4.6,
     Opus 4.7, GPT-4o)
   - Wall-clock time for a 100-sample run (rough estimate based on real test runs
     if you've done them; otherwise mark as TODO)

   If you don't have real numbers, write a "Cost calculator" code snippet instead
   that shows how to estimate cost for a given workload. Honest TODO > faked numbers.

2. An ASCII architecture diagram showing the data flow:
     JSONL inputs → Evaluator (config: judges + criteria) → per-sample judge calls
     → consensus aggregation → HTML report

   Keep it simple — no boxes-and-arrows ASCII art unless it actually clarifies.

Also:
3. Add a CHANGELOG.md if there isn't one. Start with an entry for the current
   version (0.1.0).
4. Confirm the LICENSE file matches what pyproject.toml claims (MIT).
5. Add a "Used by" section if you've used it at work — single line: "Built and
   battle-tested on 4 production GenAI evaluation pipelines." Don't name the
   employer.

Show me the diff. Do not push without my review.
```

**Acceptance:** README is more concrete and trustworthy. A reader gets a price estimate and a sense of scale within 30 seconds.

---

### Task 15 — Wire up case study pages for top 3 projects

**Status: Shipped (May 2026).** Case studies live at `/projects/neuro-judge/`, `/projects/aiden-risk/`, `/projects/ml-job-agent/`. Note: the original `/projects` index route is NOT shipped (intentionally) — the home page Work section replaces it. `src/components/Projects.tsx` no longer exists; project data is currently hardcoded inside `src/components/home-sections.tsx` (pending refactor to `src/lib/data/`).

**Why:** Project tiles on the portfolio currently dead-end. Hiring managers want to drill in.

**Files affected:**
- `portfolio-next/src/app/projects/[slug]/page.tsx`
- `portfolio-next/content/projects/*.mdx`
- `portfolio-next/src/components/home-sections.tsx` (Work section; not the old `Projects.tsx`)

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

I want each project tile in src/components/Projects.tsx to link to a case-study page
at /projects/[slug]. The case studies live in content/projects/[slug].mdx with
frontmatter:

  title:
  slug:
  github: (url)
  status: (production / open-source / archived)
  metrics: (an array of {label, value} pairs to render as a stat strip)
  tech: (array of strings)
  date: (last updated)

Mirror the /writing setup from Task 5 — same MDX pipeline, same gray-matter parsing.

Create:
1. content/projects/neuro-judge.mdx — case study. Reuse content from the blog post
   in Task 8 but reframe as a project page (less narrative, more "what does it do /
   what's the tech / how to use"). Include 3-5 metrics: e.g. "Lines of code: ~800",
   "Languages: Python", "Active issues: 0", "Cost per eval: $0.0X".
2. content/projects/aiden-risk.mdx — case study. Read the aiden-risk repo README
   for source material. Frame this as "multi-agent insurance assistant: how I split
   intent classification (Haiku) from complex reasoning (Sonnet) for cost
   optimization." Show the architecture in 4-6 lines.
3. content/projects/ml-job-agent.mdx — case study. Reuse content from Blog Post 5.

4. src/app/projects/[slug]/page.tsx — renders a project case study with
   generateStaticParams.

5. src/components/Projects.tsx — update each project tile to link to /projects/[slug]
   for the three projects above. The other tiles can still link to GitHub or stay as
   "no link" — your call.

Style consistency: dark theme, cream accents. Display the metrics as a
horizontally-scrolling stat strip near the top of each case-study page.

Run `npm run build` and confirm static export works. Add the 3 new routes to your
sitemap if you generate one (check existing setup first).

Do NOT add a comments section, view counter, or any dynamic feature. Static only.
```

**Acceptance:** Clicking a project tile loads a real case-study page with metrics, tech stack, and a link to the GitHub repo.

---

### Task 16 — Open Graph + meta tags for social sharing

**Status: Shipped (May 2026).** OG + Twitter Card metadata wired in `src/app/layout.tsx`; OG image generated via `src/app/opengraph-image.tsx`.

**Why:** When someone shares your portfolio link in Slack/Twitter/email, the preview should be polished. Right now it's probably blank.

**Files affected:** `portfolio-next/src/app/layout.tsx`, `portfolio-next/public/og.png`, per-page metadata

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

I need proper Open Graph and Twitter Card metadata so that links to my portfolio
render nicely when pasted into Slack, Twitter, LinkedIn, email previews, etc.

In Next 16 App Router, this is done via the Metadata API. Read
node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.mdx
(or whichever path is current) before changing anything.

Tasks:
1. In src/app/layout.tsx, add a generateMetadata or `metadata` export covering:
   - title (template form, "%s | Furqan Arshad")
   - description (one-liner — use my Pillar 1 thesis)
   - openGraph block with title, description, url, siteName, image (og.png), locale
   - twitter block with card type "summary_large_image"
   - themeColor for the dark navy
2. Generate a 1200×630 og.png placeholder image at public/og.png. Use a simple
   layout: dark navy background (#0c0e1a), big cream "Furqan Arshad" text, smaller
   subtitle "ML Scientist · GenAI · Neural Decoding," cream asterisk in the corner
   (matching the Prisma hero asterisk).
   - You can generate this programmatically with the `sharp` library or a quick
     HTML-to-image script. Or use a placeholder solid-color PNG and tell me to
     replace it later. Either way, leave a TODO comment in the layout indicating
     it's a placeholder if it's not final.
3. In each /writing/[slug] and /projects/[slug] route, add a generateMetadata that
   pulls the post/project's frontmatter for per-page OG title/description.

Verify with: build the site and use a tool like opengraph.dev or just view the
<head> of the built HTML to confirm tags are present.

Static export must continue to work.

Output the layout.tsx diff and any new files.
```

**Acceptance:** Pasting `furqan1pk.github.io` into a Slack channel shows a real preview with title, description, and image.

---

### Task 17 — Add a `/resume` route + nav link

**Status: Shipped (May 2026).** Embedded PDF route live at `/resume/`.

**Why:** Currently the resume PDF is at `/assets/resume/Furqan_Arshad_Resume.pdf` — buried. Hiring managers want to grab the PDF in one click.

**Files affected:** `portfolio-next/src/app/resume/page.tsx`, `portfolio-next/public/assets/resume/`

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

The resume PDF is in public/assets/resume/Furqan_Arshad_Resume.pdf. Right now there's
no /resume route in the app — recruiters can only get to the PDF if they know the
exact path.

Create src/app/resume/page.tsx that:
1. Renders an inline preview of the resume (use a <iframe src="/assets/resume/..."
   className="w-full h-screen rounded-lg" /> — simplest cross-browser approach).
2. Has a prominent "Download PDF" button at the top linking directly to the PDF.
3. Above the embed, show a single line: "Last updated [date from PDF mtime]" —
   you can hardcode this from the file's git timestamp or just leave a TODO.

Add /resume to the PrismaHero nav as { label: "Resume", href: "/resume" }. Place it
right after "Contact".

Style consistent with the rest of the site (dark navy bg, cream accents).

Static export must work.

Output the new page.tsx and the prisma-hero.tsx diff.
```

**Acceptance:** `/resume` shows the embedded PDF with a download button. Nav links to it.

---

### Task 18 — Add lightweight analytics

**Status: Shipped (May 2026).** Plausible script live in `src/app/layout.tsx`.

**Why:** You need to know if the site is working — which posts get read, what bounce rate looks like. Without this, you're guessing.

**Files affected:** `portfolio-next/src/app/layout.tsx`

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

Add Plausible Analytics (privacy-respecting, no cookie banner needed) to the site.

1. I have a Plausible account at plausible.io with a domain "furqan1pk.github.io"
   (or I'll create one — assume it exists).
2. In src/app/layout.tsx, add the Plausible <script> tag in the <head>:
     <script
       defer
       data-domain="furqan1pk.github.io"
       src="https://plausible.io/js/script.js"
     />
   Use Next's <Script> component if appropriate, or a plain <script> tag — pick
   what works with App Router static export.
3. Don't add any client-side tracking beyond the default page-view tracker. No
   custom events for now.
4. Add a comment near the script tag: "Plausible — no cookies, GDPR-safe, privacy-
   respecting. Replace with self-hosted instance if I move."

If Plausible feels like overkill, alternative: vercel/og-style hit counter or Google
Analytics — but Plausible is the right choice for a static GH Pages site (no
backend needed, low overhead).

Output the layout.tsx diff.
```

**Acceptance:** Plausible script loads. After deploy, dashboard at plausible.io shows pageviews.

---

### Task 19 — Replace generic Ferrari hero permanently

**Status: Superseded (May 2026).** Hero is now the cinematic "Furqan*" PrismaHero (dark cream-on-navy video), not the Ferrari frame-scrub OR the originally-proposed token-stream / neural-raster / cost-curve options. The three options below are no longer planned — leave them archived. If a future hero refresh happens, treat this section as historical context, not a backlog item.

**Why:** The Ferrari frame-scrub is on every fifth designer portfolio. It's mood without meaning.

**Files affected:**
- `portfolio-next/src/components/ui/prisma-hero.tsx` (replace video)
- `portfolio-next/public/hero/` (new asset dir)

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

The current Prisma hero at src/components/ui/prisma-hero.tsx uses a CloudFront video
URL of clouds + a person with a laptop. It's pretty but generic.

I want a hero that visually encodes my domain: production ML / GenAI / neural
decoding.

Three options — pick ONE and implement it. Justify the choice in 2 lines.

Option A: token-stream hero
- Background: an animated stream of tokens scrolling vertically, like watching an LLM
  stream output. Use a Canvas or WebGL approach. Tokens are mock LLM output (could
  be real Anthropic API output captured to a static file).
- Stylistically: cream tokens on dark navy, varying opacities, subtle motion blur.
- Implementation: a single <canvas> driven by requestAnimationFrame. Pre-record the
  token list at build time as a string array.

Option B: neural-raster hero
- Background: a scrolling spike-train raster (think: rows of dots representing
  neural firing). Mock neural data — generate it deterministically at build time.
- Style: cream/navy aesthetic, subtle pulse on each spike.
- Implementation: <canvas> with a 60fps render loop drawing a 32-channel × time
  grid.

Option C: cost-curve hero
- Background: a slowly redrawing cost curve (LLM eval cost over time, with a marked
  "after refactor" inflection point dropping 96%).
- Style: line graph in cream over navy. Animated "drawing" effect on entry, then
  static.
- Implementation: SVG with stroke-dasharray animation. No canvas needed.

Constraints:
- Whatever you pick: NO new third-party deps. Use existing framer-motion or plain
  Canvas/SVG.
- The animation must NOT hurt mobile performance. Test in throttled 3G simulation.
  If it's janky, simplify until it isn't.
- Static export must continue to work — no client-side fetch.
- Keep the existing Prisma overlay structure (gradient, noise, nav bar at top, big
  Furqan text bottom-left, description + CTA bottom-right). Just replace the
  background <video> with the new visual.

Implement, test in dev (npm run dev — server already configured at port 3002), and
verify the new hero renders with no console errors.

Output the prisma-hero.tsx diff and any new helper files.
```

**Acceptance:** Hero visually says "this person works on ML/GenAI/data" rather than "this person likes cinematic landscape footage."

---

### Task 20 — Add a deploy script

**Status: Shipped (May 2026).** Lives at `portfolio-next/scripts/deploy.sh`.

**Why:** Right now deploying is "build, copy out/, commit, push" with manual steps. After the third deploy you'll skip steps and break the live site. Automate now.

**Files affected:** `portfolio-next/scripts/deploy.sh`, `portfolio-next/package.json`

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

I deploy this Next.js portfolio (output: "export") to my GitHub Pages repo at
/Users/furqan1pk/Documents/github/furqan1pk.github.io. Right now this is a manual
multi-step process and I want a single command.

Create scripts/deploy.sh that:

1. Verifies the working tree of the source repo (portfolio-next) is clean. If it has
   uncommitted changes, it should bail with an error: "Source repo has uncommitted
   changes. Commit or stash before deploying."
2. Runs `npm run build`. Bails on any non-zero exit.
3. Reads the source git short SHA into a variable.
4. cd into ../furqan1pk.github.io. Verifies the working tree is clean there too. Bail
   if not.
5. Removes everything in the Pages repo EXCEPT:
     .git/
     .nojekyll
     CODE_OF_CONDUCT.md
     LICENSE
     README.md
   Use a safe whitelist approach (find with -not match), not rm -rf.
6. Copies portfolio-next/out/* into the Pages repo root (not the out/ folder itself —
   the contents).
7. Stages everything: git add -A
8. Commits with a message: "deploy from portfolio-next@<short-sha>"
9. STOPS BEFORE PUSHING. Prints: "Deploy staged. Review with `git diff HEAD~1 |
   head -100`, then run `git push origin main` from
   /Users/furqan1pk/Documents/github/furqan1pk.github.io to publish."

Add an npm script in package.json: "deploy": "./scripts/deploy.sh"

Make the script executable (chmod +x).

Test the script end-to-end without actually pushing. Show me what gets staged.

Do NOT push to remote. Do NOT skip git hooks. The script should refuse to run if
there are uncommitted source changes.
```

**Acceptance:** `npm run deploy` builds, syncs, and stages a commit. Pushing remains a manual final step.

---

### Task 21 — RSS feed for /writing

**Status: Shipped (May 2026).** Feed built via `portfolio-next/scripts/build-feed.mjs`.

**Why:** Once you have 3+ posts, an RSS feed is a tiny lift that lets readers (and Hacker News bots) follow you. Costs you nothing.

**Files affected:** `portfolio-next/src/app/feed.xml/route.ts` or static gen

**Prompt:**

```
Working in /Users/furqan1pk/Documents/github/portfolio-next.

Once Tasks 5-10 are done and I have published blog posts, generate an RSS feed at
/feed.xml.

For a static export, this means generating feed.xml at build time (not via a route
handler — those don't work with output: "export").

Approach:
1. Add a build script (scripts/build-feed.ts) that:
   - Reads all MDX files in content/writing/
   - Filters out drafts
   - Sorts by date desc
   - Generates RSS 2.0 XML
   - Writes to public/feed.xml
2. Wire it into npm run build via a "prebuild" script in package.json:
     "prebuild": "tsx scripts/build-feed.ts"
3. Use the `feed` npm package for RSS generation (well-maintained, simple API). Or
   write the XML by hand if you prefer fewer deps — both are fine.

Add a <link rel="alternate" type="application/rss+xml" href="/feed.xml"> in the
<head> via layout.tsx metadata.

Test: after running npm run build, public/feed.xml should exist with all my
non-draft posts in valid RSS 2.0 format. Validate with a feed validator if possible.

Output the new script and the layout.tsx + package.json diffs.
```

**Acceptance:** `out/feed.xml` is valid RSS 2.0 and contains every published post.

---

## Part 5 — Suggested execution order

**Weeks 1–4 are done.** All cleanup, writing infrastructure, blog posts, case study pages, polish routes, OG tags, Plausible, deploy script, and RSS shipped in May 2026. The hero was replaced with the cinematic PrismaHero rather than any of the three Task 19 options.

**What's left from the original 21 tasks:**

- Task 2 — Verify GitHub pins are in place (5 min, manual UI).
- Stretch blog post: "How I use Claude Code for vibe coding" (from Part 3).

---

## Part 6 — How to measure if this is working

After Week 2 is shipped:
- Plausible should show >50 unique visitors per week (recruiters + LinkedIn click-throughs).
- One of your blog posts should have been read more than 3x more than the others. That tells you which pillar resonates — double down on it.

After Week 4:
- Time on `/writing/[slug]` pages > 90 seconds means people are actually reading.
- /resume should be one of the top-5 most-visited routes (recruiters going for the PDF).
- If you post the vibe-coding post on Hacker News and it gets > 10 upvotes, that's signal it's worth doubling down.

If after 8 weeks nothing has changed in your application response rate, the issue isn't the portfolio anymore — it's the résumé positioning, or the roles you're targeting. Different problem.

---

## Part 7 — Things to leave alone (don't yak-shave)

- Dark/light mode toggle. Nobody using a portfolio hits the toggle.
- A custom CMS / headless CMS for blog posts. Markdown files in the repo are fine until you have 50+ posts.
- A custom font. Inter is great. Don't pay for typography until you have an audience.
- Internationalization. You're applying to English-speaking roles.
- A comment system (Disqus, Giscus). Adds noise and spam vector.
- Personal branding logo / icon. The asterisk after "Furqan*" is enough.

---

_Document last updated 2026-05-23 (audit pass to mark shipped tasks). Original plan written 2026-05-07. Maintained by Furqan + Claude._
