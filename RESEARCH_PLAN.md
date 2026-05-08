# Research Marketing Plan

How to surface your research output and reposition you as "applied ML scientist who *also* publishes."

---

## What changed in the story

Before today's update, your public surface said: ML Scientist II at Wayfair, one CHI EA paper from 2017. The implication was "applied work, no current research output."

The reality:

- **Conference-level (peer-reviewed):** IEEE EMBS NER 2025 poster (co-author, neural decoding); IGARSS 2026 accepted (atmospheric science); RSNA 2026 abstract submitted (medical imaging / conformal prediction for PET-guided radiotherapy).
- **Journal-level:** AQI paper accepted with minor revisions; Springer Nature *Discover Atmosphere* under peer review (5 reviewers, 1 report in).
- **Preprint:** SSRN / Lancet collection.
- **In writing:** NER 2025 full manuscript; INIMAP DARPA paper draft.
- **Drafts:** Pakistan gender-disparities bibliometric.

That puts you in a different category. Hiring managers at AI-research-heavy companies (Anthropic, DeepMind, FAIR, Cohere, Mistral, lab teams at the big AI startups) screen for candidates who maintain research output alongside engineering work. You actually do — it just wasn't visible until now.

---

## What I shipped today

1. **`/publications` route** with all 8 outputs, status-tagged (under peer review / accepted / preprint / in preparation / draft / published) and color-coded.
2. **`/now` updated** to mention three papers in flight, links to `/publications/`.
3. **Nav** now includes a "Publications" link.

---

## What I need from you (info gaps)

I built the publications page with placeholders where I didn't have full info. You should drop me the exact data so I can fix:

| # | Item | What I need |
|---|---|---|
| 1 | AQI journal paper | Exact title and journal name (e.g. "Atmospheric Pollution Research", "Aerosol & Air Quality Research"). It's listed as "Urban air-quality assessment in Pakistan" — placeholder. |
| 2 | SSRN preprint | Exact title (the link is hardcoded but title is generic). |
| 3 | Plant-based indoor air paper | Confirm author order — I have it as "Usman Nazir, Furqan Arshad, et al." |
| 4 | IGARSS 2026 paper | Confirm author order. Accepted-paper DOI when assigned. |
| 5 | NER 2025 manuscript | Once submitted, I'll add the journal/conference target. |
| 6 | INIMAP paper | Confirm author list. Target venue if decided. |
| 7 | Gender disparities | Decide: keep listed as "draft" or hide until submitted? |
| 8 | CHI EA 2017 | Confirm I have your name listed correctly ("incl. Furqan Arshad"). |

Send me a single block with the corrections and I'll edit the publications array in [src/app/publications/page.tsx](src/app/publications/page.tsx).

---

## What you should update on the resume PDF

Your current resume has only one publication line (CHI EA 2017). It should have a fuller Publications section. Suggested edits to your resume PDF:

```
PUBLICATIONS

Ghodrati, M.T., Lebedev, K., Arshad, F., Morelli, R., Moxon, K. (2025).
"Role of Sensory and Motor Local Field Potentials in the Encoding of Time
Interval During a Voluntary Motor Timing Task." Poster, IEEE EMBS NER 2025
(San Diego). Manuscript in preparation.

Nazir, U., Arshad, F., et al. (2026). "Evaluation of plant-based indoor air
purification in urban environments in Pakistan." Springer Nature, Discover
Atmosphere — under peer review.

Nazir, U., Arshad, F., et al. (2026). "Remote Sensing of Urban Structure and
Vegetation Effects on Atmospheric Pollutants." IGARSS 2026 — accepted.

Nazir, U., Arshad, F., et al. (2026). [AQI title] — accepted with minor
revisions, revised manuscript submitted.

Nazir, U., Arshad, F., et al. (2026). [SSRN title]. SSRN preprint.
ssrn.com/abstract=6581360

Arshad, F., et al. (2024). "INIMAP: Implantable Blood Pressure Monitoring
Sensor." DARPA-funded — manuscript draft.

Abdul Ghafoor, M., Arshad, F., et al. (2017). "LiveDliver & HepOrganizer:
A Digital No to Hepatitis in Pakistan." ACM CHI EA.
```

Cut "Methods: Classification, Regression" line in your skills section to make room. That line is undergrad-level vocabulary, the publications are stronger signal.

---

## Marketing wins to chase next

### 1. The follow-up blog post: "Side projects vs. side research"

You're a useful kind of hybrid: ML engineer at a company that pays you for production GenAI, AND active research collaborator on neuroscience + atmospheric science papers. That's a rare combo. Write a post about how you balance the two.

Working title: **"Engineer by day, co-author by night: how side research compounds"**.

Angle: The same instinct that makes a good production ML engineer (caring about the unit of measurement, the cost model, the eval) is what makes a useful research collaborator. Use the NER 2025 LFP-encoding poster as a case study — you helped frame the analysis even though Mohammad was first author and presented in San Diego.

This is Pillar 2 (multi-domain breadth) + Pillar 3 (vibe-coding velocity) at the same time.

### 2. Get the SSRN preprint pinned on your homepage

A live "Latest preprint" callout near the hero on the homepage links to SSRN. Recruiters click it. It's the single highest-leverage research signal you can show without a full paper.

I'll wire this in on your call — needs the actual paper title.

### 3. Finish the INIMAP paper

This one is sitting at "abstract written, draft ready, paused due to Wayfair." It's DARPA-funded, has interesting clinical numbers (99% benchtop, 80% live), and the paper draft already exists. Two evening sessions of finishing work and you have a real submission.

Targets to consider: IEEE TBME (Transactions on Biomedical Engineering), JNE (Journal of Neural Engineering), or BME Frontiers. All accept implantable-sensor work.

### 4. Get the NER 2025 manuscript out

You're a co-author on a paper actively being written. Once it's submitted, ask Mohammad to put you on the arXiv preprint version. arXiv adds your name to a Google Scholar profile that recruiters search.

### 5. Create a Google Scholar profile

If you don't have one, set up scholar.google.com/citations?user=YOU. Even a 3-paper profile (CHI EA + the two air-quality papers + the SSRN preprint) is a discoverable signal. It also ranks above your portfolio in some recruiter searches.

### 6. Update LinkedIn featured section

Pin the SSRN preprint, your `/publications` page, and your top 3 GitHub repos in LinkedIn's "Featured" section. That section is the first thing recruiters see after your headline.

---

## What this changes about the original review

The hiring-manager review (May 7) flagged "no publications surfaced" as a yellow concern. That concern is now mostly resolved — once you fill in the titles and we deploy, the publications signal goes from "implied" to "verifiable." Combined with the strengthened GitHub side (neuro-judge polished, profile README updated, portfolio overhaul shipped), you've closed roughly 60% of the credibility gap that review identified.

The remaining gaps are:

- Get one more thing onto Google Scholar (any paper, indexed) — high leverage, low effort.
- Open one upstream PR somewhere in your stack — converts you from "0 PRs" to "open source contributor."
- Ship the Wayfair-experience blog post (already drafted: `/writing/llm-eval-cost-reduction/`) somewhere external — Hacker News, Substack, LinkedIn long-form. The reach matters more than the prose.

Do those three this month and the gap is essentially closed.

---

_Written 2026-05-08. Companion to PORTFOLIO_PLAN.md._
