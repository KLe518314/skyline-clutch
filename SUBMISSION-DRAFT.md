# Devpost submission draft — Skyline Clutch (Category 3: Event Mini Game)

> DRAFT — do not submit before 2027-01-11. Video URL and the JetBrains
> tools section must be finalized first (see TODOs at the bottom).

## Title

Skyline Clutch

## Tagline

A 90-second Cloud9 booth game: draft the counter, peek the Sharpshooter,
make the clutch call — powered by real GRID data.

## Inspiration

At a Cloud9 booth, a fan has about 90 seconds between queue steps. A game
that needs a tutorial, a login, or network access fails on the spot. Last
year's winning minigame proved fans will replay a fast arcade loop for a
leaderboard — but its games were generic, with no connection to the
esports skills Cloud9 coaches actually train. Skyline Clutch keeps the
90-second loop and makes every second a coaching skill.

## What it does

One continuous 90-second run, mouse-only, zero tutorial:

1. **Draft Dash (0–30s)** — the enemy shows two roles; pick the counter
   from three cards. Six rounds, streaks pay double.
2. **Operator Peek (30–60s)** — targets pop across five lanes (LONG A /
   MID / LONG B / SHORT A / SHORT B). Click the Sharpshooter only —
   teammates and drones cost 50 points. Under 250ms pays double; the pace
   tightens from 950ms to 550ms.
3. **Clutch Call (60–90s)** — read a real GRID tendency and make the
   call: Clear, Rotate, or Hold. 150 points per right call.

Results: rank (Bronze / Silver / Gold / Cloud9 Clutch), breakdown, a
3-letter arcade tag, and a local Top-10 daily leaderboard (localStorage,
date-keyed, CSV export, `?board=1` second-screen view). 15s idle
auto-reset returns the game to the attract screen for the next fan.

## How we built it

Zero-dependency static site (vanilla HTML/CSS/JS, no build step, no
node_modules) — one click on the GitHub Pages link and it plays, even
offline after load. All art is CSS and glyphs; all sound is WebAudio.
Six original roles, no Riot names or assets.

Coach intel comes from the official GRID starter data, aggregates only:
VALORANT 20,811 agent-games (Omen most-picked, 2,642; Sentinel rarest
role, 18.3%), C9 VAL 45 games (Omen 30/45), C9 GC 21 games (Neon 20/21),
C9 Kia 142 games. Method and license compliance in `METHODOLOGY.md`.
Raw GRID data was never committed (`.gitignore` + pre-push check).

## Challenges we ran into

- The GRID license forbids redistributing raw data — so the game carries
  only percentages and sample sizes, and the first draft's invented
  "trap density" numbers were thrown out and replaced with measured
  aggregates.
- A perfect draft run could farm points by looping rounds — capped at 6
  rounds after a recorded playthrough scored 6,200.
- The demo video's first take froze on the clutch screen because the
  results wait timed out — fixed and re-recorded.

## Accomplishments that we're proud of

- A complete, verified 90-second loop: scripted headless playthrough,
  0 JS errors, all three phases, leaderboard save, auto-reset.
- Every coach number in the game is a real measured aggregate with its
  sample size cited.
- A booth game that works with no network, no login, and no install.

## What we learned

- Read the data license before the data.
- For a booth game, reliability work (timers, resets, offline behavior)
  matters more than the fun mechanic — it only shows up after dozens
  of plays.

## What's next for Skyline Clutch

- JetBrains polish phase (WebStorm + Junie) once trial codes arrive.
- Kle playtest on real hardware; 50-run stress test.
- More GRID tendencies (LoL draft angles) as a second game mode.

## JetBrains tools used

> TODO — update after the polish phase with real usage. Current honest
> status: v0.1 was built by an AI agent (Muse) from the approved scheme.
> WebStorm, JetBrains Air, and Junie are the tools for the polish phase
> (Dec 9–28), once the trial codes arrive. Do NOT submit claiming Junie
> wrote the game loop — it did not. See `AI_SHOWCASE.md` (draft).

## Links

- Live demo: https://kle518314.github.io/skyline-clutch/
- Repo: https://github.com/KLe518314/skyline-clutch (MIT, public)
- Demo video: https://www.youtube.com/watch?v=u4Z9b5OVyZc (public, on the
  NightShiftFiles channel, uploaded 2026-12-02; file
  `demo-video/skyline-clutch-demo.mp4`, 1:46, in repo)
- Screenshots: `screenshots/` (01 attract, 02 draft, 03 peek,
  04 results)
- Bonus entry ($1,000 Best AI-Powered Workflow Story): `AI_SHOWCASE.md`
  — TODO, rewrite after the JetBrains polish phase.

## Submission checklist (for 2027-01-11)

- [x] Video uploaded to YouTube (public), URL pasted above
- [ ] `AI_SHOWCASE.md` rewritten with real JetBrains usage
- [ ] `.idea/` / `.junie/` / `.air/` committed as evidence
- [ ] Devpost draft created with 4 screenshots + description above
- [ ] Category: Event Mini Game (only one)
- [ ] Final playthrough on the live Pages link, 0 errors
