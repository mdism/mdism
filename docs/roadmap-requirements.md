# Roadmap & playbook requirements

The living spec for every roadmap/playbook under `site/guides/`. Ismail adds points over time; each change
gets a line in the **Change log** at the bottom. This file is kept outside `site/` so it is not published.

Status keys: **Done** (built), **Planned** (agreed, not built), **Proposed** (waiting for Ismail's decision), **Gap** (known shortfall).

---

## 1. Goals

| # | Requirement | Status |
|---|---|---|
| G1 | Self-contained: a reader should not need to look elsewhere unless they want to go deeper. | Done |
| G2 | Useful to other people (public learning resource) **and** to Ismail (track own progress). | Done |
| G3 | Reusable: the same engine, layout and content format for every future roadmap. | Done |
| G4 | Grouped by category on a Roadmaps landing page; listed in a Roadmaps top-menu dropdown. | Done |

## 2. Where things live

| Path | What it is |
|---|---|
| `site/assets/js/roadmaps-data.js` | **The one list of roadmaps and categories.** The Roadmaps menu (every page) and the landing page read it. |
| `site/guides/index.html` | Roadmaps landing page, grouped by category. |
| `site/guides/_playbook/playbook.js` / `playbook.css` | Shared playbook engine (layout, quiz, mock interview, glossary, print). Do not copy it per roadmap. |
| `site/guides/<roadmap-id>/index.html` | Thin shell: site header, then loads `roadmap.js`, the topic files and the engine. |
| `site/guides/<roadmap-id>/roadmap.js` | Roadmap metadata: title, intro, modules (topic order), study plan, role notes. |
| `site/guides/<roadmap-id>/topics/<topic-id>.js` | **One file per topic.** Calls `PB.topic({...})`. |
| `site/guides/saif-playbook/` | Older one-off 90-day playbook (private, `noindex`, not listed). |

Topic files are `.js` (not `.json`) so the playbook also works when opened straight from disk (`file://`).

## 3. Playbook page requirements

### 3.1 Every topic must have

| # | Section | Field in topic file | Status |
|---|---|---|---|
| T1 | Plain-language explanation | `explain` | Done |
| T2 | Why it matters for the target role | `why` | Done |
| T3 | Analogy | `analogy` | Done |
| T4 | Key concepts (also feed the glossary) | `concepts[]` | Done |
| T5 | Diagram (built from data: `pipeline`, `layers`, `hub`, `compare`, or raw `svg`) | `diagram` | Done |
| T6 | Worked examples, with code where useful | `examples[]` | Done |
| T7 | Starter level (what to know first / small setups) | `starter` | Done |
| T8 | Enterprise level (scale, governance, multi-team) | `enterprise` | Done |
| T9 | Architecture notes and trade-offs | `architecture` | Done |
| T10 | Common mistakes | `pitfalls[]` | Done |
| T11 | Hands-on exercises | `handsOn[]` | Done |
| T12 | Cheat sheet | `cheatsheet[]` | Done |
| T13 | Knowledge check (multiple choice, scored on screen, explanation per answer) | `quiz[]` | Done |
| T14 | Interview questions: answer, main points and interviewer expectations hidden behind **Show answer** | `interview[]` | Done |
| T15 | References and further study (official docs first) | `refs[]` | Done |

### 3.2 Whole-playbook features

| # | Feature | Status |
|---|---|---|
| P1 | Home: how to use, modules, topic cards, progress | Done |
| P2 | Mixed knowledge check across chosen topics, score shown on screen | Done |
| P3 | Mock interview: pick topics, reveal answer, self-grade (strong / partial / missed), score and per-topic breakdown | Done |
| P4 | **Scores are not saved anywhere** (Ismail, 30 Nov 2026) | Done |
| P5 | Topic "mark as done" progress, saved only in the visitor's browser (localStorage), with reset | Done (confirm with Ismail) |
| P6 | Glossary built from every topic's `concepts` | Done |
| P7 | All cheat sheets on one page | Done |
| P8 | Study plan (suggested weekly order) | Done |
| P9 | Search across topics | Done |
| P10 | Print / save as PDF (answers expanded, menus hidden) | Done |
| P11 | Light / dark theme follows the site toggle | Done |
| P12 | Works on phones (no horizontal scroll, 16px gutters) | Done |
| P13 | No tracking, no external scripts, no AI calls | Done |

### 3.3 Extra features (approved by Ismail, 2026-11-30)

These are now part of the standard for every roadmap built on the shared engine.

| # | Feature | Status |
|---|---|---|
| X1 | Export / import progress as a JSON file (sidebar buttons), to move between devices | Done |
| X2 | Flashcards from concepts and interview questions (flip, next, shuffle; nothing saved) | Done |
| X3 | "Copy AI tutor prompt" button per topic (`tutorPrompt` in roadmap.js) | Done |
| X4 | Cheat-sheet page with "Save cheat sheet as PDF" (print styles, answers opened) | Done |
| X5 | Timed mock interview (off / 2 / 3 / 5 min per answer) | Done |
| X6 | Certification map per roadmap (`certs` in roadmap.js) | Done |
| X7 | Case studies linked per topic (`cases` in roadmap.js, each with `topics: [...]`) | Done |
| X8 | List the AI Governance & Audit playbook on the Roadmaps page | Done |

### 3.4 Older playbook: AI Governance & Audit (`site/guides/ai-governance-audit/`)

This playbook predates the shared engine and is a single 90-day file. It was renamed from `saif-playbook` and made generic (no personal name, employer or résumé details; "you" instead of "he"). Uppercase SAIF stays where it means Google's Secure AI Framework. The old `/guides/saif-playbook/` URL is not redirected, so the name stays out of the URL. Progress saved in the browser keeps working because the storage keys did not change.

| Standard | State |
|---|---|
| T1 Why / T2 explanation / T5 key concepts / T9 references / T12 interview Q&A | Had it |
| T12 main points and interviewer expectations behind "Show answer" | Added (extras.js) |
| T8 knowledge check with scoring | Added: 24-question quiz, shuffled options, nothing saved |
| P5 mock interview with self-scoring | Added |
| P7 glossary | Added (214 terms from Key concepts) |
| X4 cheat sheet | Added (15 rows) |
| T4 diagrams | Added 2 on the plan view; not per day |
| Site theme sync, canonical link, back link to Roadmaps | Added |
| T3 analogy, T6 starter vs enterprise, per-day diagrams | Gap: would need per-day rewriting; next step is to port it to the shared engine |

## 4. Roadmaps menu and landing page

| # | Requirement | Status |
|---|---|---|
| R1 | "Roadmaps" item in the top menu of every page, with a dropdown listing roadmaps grouped by category | Done |
| R2 | Landing page at `/guides/` grouping roadmaps under categories, showing level, topic count, hours | Done |
| R3 | Shows "your progress" per roadmap if the visitor has ticked topics | Done |
| R4 | Roadmaps marked `status: "soon"` show as Coming soon (not linked) | Done |
| R5 | Roadmaps marked `listed: false` stay off the menu and landing page | Done |
| R6 | Ctrl+K command menu includes Roadmaps | Done |

## 5. Content quality rules

1. Plain English first, jargon second; define each term the first time (and add it to `concepts`).
2. Every topic covers both **starter** and **enterprise** level.
3. Interview answers give: a model answer, 3–6 main points, what the interviewer is looking for, and red flags where useful.
4. References: official docs and original papers first, then well-known courses. No paywalled-only links.
5. Prices and service names change: say "check current pricing" instead of hard-coding numbers, and date-stamp anything time-sensitive.
6. Diagrams must be readable on a phone and in both themes (use the data diagram types).

## 6. How to add a new roadmap (no need to redefine anything)

Sections 1–5 are the standing spec for **every** roadmap. A new roadmap only needs its own section under 7+
(target, modules, topics, open questions). Everything else (sections per topic, quiz, interview format with
Show answer, mock interview, scorer, glossary, print, progress tick, menu entry) comes from the shared engine.

Starter files: `docs/roadmap-topic-template.js` (one topic, every field explained).

1. Copy `site/guides/ai-solutions-architect/` to `site/guides/<new-id>/`.
2. Edit `roadmap.js` (title, intro, modules, plan) and replace the files in `topics/` (one per topic; see any existing topic for the format).
3. Update the `<script>` list of topic files in `index.html`.
4. Add an entry to `site/assets/js/roadmaps-data.js` (and a category if it is new).
5. Run `python scripts/bump_version.py <MINOR+1> "Added <name> roadmap"`, commit, push, deploy.

## 7. Roadmap: AI Solutions Architect / AI Solutions Specialist

Target: interviews for AI Solutions Architect and AI Solutions Specialist roles (presales and delivery).

Modules and topics (order is the study order):

1. **AI foundations:** LLM fundamentals · Prompt engineering · RAG · Fine-tuning · Agents & MCP · Evaluation & LLMOps
2. **AI solution architecture:** AI solution architecture · AI security · Responsible AI & governance · Cost & FinOps
3. **Cloud & platform:** Cloud fundamentals · AWS for AI · Azure for AI · Docker · Kubernetes · DevOps, CI/CD & IaC · Data & vector databases
4. **The architect role:** Discovery & solutioning · System design · Behavioural interviews & case studies

Open questions for Ismail:
- Any topics to add (e.g. GCP / Vertex AI, Databricks, MLOps for classic ML, networking deep dive, Python for AI)?
- Target companies or job descriptions to tune the interview questions to?

---

## Change log

| Date | Change | By |
|---|---|---|
| 2026-11-30 | X1–X8 approved and built. SAIF playbook renamed to AI Governance & Audit, made generic, checked against the standard (section 3.4) and listed on Roadmaps. Reference links reviewed; vague or moved links replaced with stable pages. | Claude for Ismail |
| 2026-11-30 | First version: spec from Ismail's request; AI Solutions Architect roadmap, Roadmaps menu and landing page. | Claude for Ismail |
