# Best AI-Powered Workflow Story — DRAFT (not final; JetBrains phase pending)

> Honest status, 2026-12-02: v0.1 was built by an AI agent (Muse) directed
> by the solo entrant — hand-written static site, no build step. The
> JetBrains tools (WebStorm + Air + Junie) are the planned tools for the
> polish phase (Dec 9–28), once the trial codes arrive by email. This doc
> must be rewritten with the real JetBrains usage before submission. Do NOT
> submit the earlier claims that Junie wrote the game loop — that did not
> happen, and claiming it would be false.

## What actually happened so far (v0.1, 2026-12-02)

- **The agent (Muse) built the game** from the approved scheme: three
  phases, scoring, local leaderboard, booth auto-reset, WebAudio. Files
  written by hand, verified by a scripted 90-second headless playthrough
  (Playwright, 0 JS errors) and screenshot checks of each screen.
- **The data pipeline was agent-driven.** The agent read the GRID starter
  README and AGENTS.md *before* touching data, pulled only the small meta
  CSVs (not the 1.4 GB event feeds), computed aggregates with a short
  Python script, and baked only percentages + sample sizes into
  `js/insights.js`. The same read caught the license red line — raw GRID
  data must never be committed — before any file was staged.
- **The honest-numbers check.** The first draft of the clutch intel cited
  trap-density percentages. The review loop asked "where did this number
  come from?" — the answer was "nowhere, it was invented." Those lines
  were replaced with measured aggregates (role pick shares, C9 pick
  rates), each with its sample size. The agent drafted fast; the human
  kept it honest. That is the workflow story: fast drafting, then a
  verification step that can say no.

## Planned JetBrains phase (Dec 9–28, after trial codes arrive)

- **WebStorm** becomes the IDE for all polish work (booth-mode
  refinement, stress-test fixes, accessibility pass) — no more editing
  files outside an IDE.
- **Junie** (Junie Lite, free until 2026-12-31) takes defined tasks:
  the 50-run stress-test harness and the leaderboard CSV export edge
  cases. Each Junie change is reviewed in the IDE diff view and verified
  by a headless run before commit.
- **JetBrains Air** runs the polish streams in parallel (one per phase),
  so a change in one phase cannot silently edit another.
- When this phase is done, this doc gets rewritten with what each tool
  *actually* did, with `.idea/` and `.junie/` committed as evidence.

## What we learned so far

- Read the data license before the data. The single most valuable agent
  action in this build was reading the starter repo's README first.
- Split work by phase, review by diff, verify by running the game — that
  loop, not the model, is what makes a solo build shippable.
- For a booth game, the most valuable AI contribution is reliability
  work: timers, resets, and offline behavior that only show up after
  dozens of plays.

## Evidence

- Live demo: https://kle518314.github.io/skyline-clutch/
- Methodology: `METHODOLOGY.md` (measured aggregates, license compliance).
