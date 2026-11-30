@AGENTS.md

# Project notes

Personal Duolingo-style study app for a first-year PPE student at Utrecht University. See README.md for layout and commands.

## Content layout

Each course is `src/content/courses/<course-id>/` with one file per lecture week (`w2.ts`, `w3.ts`, ...). A week file exports a `WeekContent`: one study topic plus one Basics unit and one Advanced unit. `index.ts` lists the weeks in order via `courseFromWeeks`. To add a new week: extract the slides (`source-material/.text/` holds text extracts), write `wN.ts`, add it to the course's `index.ts`, run `npm run check`.

ID scheme: lessons `wN-b1`, `wN-a1`; exercises `wNb1-01`, `wNa1-01`; topics `wN-<slug>`.

Exercise types: `choice`, `truefalse`, `fill`, `match`, `order`, `multi` (select all that apply) and `open` (explain, reveal a model answer, tick covered key points; passes at 60%). Each advanced unit ends with a "Think it through" lesson mixing `open`, `multi` and calculation questions.

Readings: assigned articles live in `source-material/<course>/Articles/`, student notes in `source-material/<course>/Notes/`. The student only needs an article's key concepts and theories. Each article gets "Reading: ..." study sections, key terms, a citation in `readings` and a Basics "Reading: ..." lesson; a week with readings also gets an Advanced "Reading: ..." lesson placed before "Think it through". Scanned PDFs have no text layer: render the pages to images to read them.

Student notes: `source-material/` also holds revision notes by last year's students. Content based on them is flagged: `fromNotes: true` on a `WeekContent` (whole week, e.g. a lecture not given yet) or on a single lesson, and section headings say "(from student notes)". When this year's slides for such a week arrive, rewrite the week from the slides and drop the flag.

## Content rules

- Course source files (slides, readings) live in `source-material/`, which is git-ignored because the repo is public. Never commit them, and never copy long verbatim passages from them into `src/content/`: write summaries and questions in your own words.
- Lessons are short: 5-10 exercises, mixing types. Basics = concepts and definitions. Advanced = arguments, evaluating evidence, applying theory.
- Test concepts and theories, not who said what. Never ask the student to match a person to a theory (the student asked for this explicitly for Comparative Democratic Institutions); name the theory instead (e.g. "the freezing hypothesis", not "Lipset and Rokkan"). Authors may appear in study material and reading citations.
- Every exercise needs a stable `id`, unique within its course. Never rename or reuse IDs; saved progress depends on them.
- Prefer an `explanation` on exercises where the reason for the answer isn't obvious.
- A question that builds on an earlier one (same example, numbers from the previous answer, "this model") needs a `context` with the setup it uses, shown above the question, so it also makes sense on its own in a mistake review. `npm run check` warns about likely follow-ups without one.
- Only state what the source material supports. Mark anything not from the course material clearly, or leave it out. Student notes contain errors: cross-check them against the slides and Allen, and correct or drop doubtful claims.
- Multiple-choice distractors must be plausible and of similar length to the correct answer; put extra detail in `explanation`. `npm run check` warns when the correct option is guessable by length.
- Run `npm run check` after editing content.

## Graphs

Graphs are data, drawn by `src/components/GraphView.tsx` with react-native-svg (`Graph` in `src/content/types.ts`): `plot` graphs (lines, curves `y = f(x)`, shaded areas, points with guides, arrows, text) and `bars`. A study section shows its `graphs` after its paragraphs; an exercise's `graph` sits above the question. Week files define their graphs as constants at the top and reuse them in sections and exercises (often a labelled version for the summary and an A/B/C or P/Q version for questions). Rules:
- Use the course's own numbers. Where the material gives only a point or two, draw straight lines through them and say "sketch" in the title or caption; never present invented data as real. Illustrative numbers (e.g. the funfair scores) must be called illustrative.
- Do not attach a graph to a question if it shows the answer in its title, a label or a marked point; use a neutral version (named `..._QUESTION`, `..._PQ`, `..._ABC`) or a separate graph question. Captions are safe: a question shows its graph's caption only after answering, so a question must not need its caption either. `npm run check` warns when a title or label spells out the answer, but it only catches literal matches.
- Keep line labels short (put formulas in the caption) and look at every new graph in the web preview for labels that overlap or sit on a line; `labelSide` and `labelAt` (0-1 along a line) move labels. Next to a falling line use `above-right` or `below-left`, next to a rising line `above-left` or `below-right`; where two lines cross at a point, use a separate `text` element.
- `npm run check` validates graphs (axes, ticks, points on the axes, curves finite). Each Microeconomics week has a "Graphs: ..." Basics lesson built around reading graphs.

## Delivery

The app ships as an APK via EAS Build (`preview` profile); since 1.3.0 it includes react-native-svg for graphs. Content-only changes can go out with `eas update --channel preview --environment preview`; changes to native packages or app.json need a new build. The runtime version follows `version` in app.json (policy `appVersion`): bump it for every native change, so OTA updates never reach an APK without the matching native code.

The web version (for iPhone users) is a static export on EAS Hosting: `npx expo export --platform web`, then `eas deploy --prod`. It does not update over the air: export and deploy again after every content or app change. Static export only builds pages for known URLs, so each dynamic route re-exports a `generateStaticParams` from `src/lib/staticParams.ts`; a new dynamic route needs one too, or opening its URL directly gives "Not Found". Do not put an `index.tsx` inside a dynamic folder that has other pages (e.g. `material/[courseId]/index.tsx` next to `[topicId].tsx`): it is exported as a folder `index.html`, which EAS Hosting only serves with a trailing slash. Give it its own route instead, as `study/[courseId].tsx` does. Pages are pre-rendered in Node, so code that runs at import time must not touch `window` or browser storage, and the first render on web must match the pre-rendered HTML (see `useHydrated`). `src/app/+html.tsx` holds the page shell and home-screen meta tags.

The app icon (owl, sun, shield, "PPE" banner) is drawn in code by `scripts/make-icon.js`, which renders every icon PNG; see its header for how to run it. A new icon needs a new APK.

Streak reminders are local notifications (expo-notifications): `src/lib/reminders.ts` plans them (pure, no native calls), `src/lib/notifications.ts` schedules them and re-syncs on app start, on foreground and when the streak changes.

Leaving a started lesson or review asks first (`src/lib/useLeaveGuard.ts`, `LeaveDialog`). Navigation inside the app is held back by `usePreventRemove` from `expo-router/react-navigation` (SDK 58 moves it to `expo-router`). The browser's back button bypasses that hook, so `src/lib/browserBack.ts` stops it; it must stay imported at the top of the root layout, because its listener has to be added before the router's. Close screens with `leaveScreen()`, not `router.back()`, which does nothing after a reload on the web.

## Progress and rewards

Progress is saved by zustand `persist` in `src/store/progress.ts` (storage version 1, no migrate function). Add new fields with defaults in `initialData` and `partialize`; never bump the version without writing a migration, or saved progress is lost.

The XP levelling system is called "rank" in code and UI, because "level" already means a year and tier (Year 1 · Basics). The rank table is `RANKS` in `src/lib/ranks.ts`; XP boosts (duration and steps up to 10x) are in `src/lib/boost.ts`. Both are pure and can be changed freely. Ranks unlock rewards: `TIER_UNLOCKS` in `ranks.ts` lists what each tier adds (every tier keeps the rewards below it): the highest XP boost (locked below Iron), the perfect-lesson bonus, a weekly streak freeze (`src/lib/streak.ts`; covered days are stored in `frozenDays`), boosts that step down every 5 minutes instead of ending, longer boosts, and leaderboard name styles and a profile frame (`PlayerName`, `ProfileFrame`). Leaderboard name styles are worked out on each device from the player's total XP, so they need no server change. Lesson XP (`lessonXp` in `src/store/progress.ts`) rises with first-try accuracy, 10-20 XP for Basics and 10-25 XP for Advanced, plus the rank's perfect bonus at 100%. Daily goals (`src/lib/goals.ts`) are stored as a level (Casual to Intense); the XP a level asks for grows 4% of its base per rank, using the rank at the start of the day. Old saved goals in XP are mapped to a level by the persist `merge`.

## Online (leaderboards)

Backend: Supabase (free plan). `supabase/schema.sql` holds all tables, row level security and functions; the owner pastes it into the dashboard SQL Editor (re-runnable). The client is `src/lib/supabase.ts` (public URL and publishable key; never add a secret key or the DB password) and `src/store/online.ts`. Studying stays offline; each device uploads its XP per day (idempotent upserts keyed by user, device and day), and leaderboards are computed server-side. Session storage uses AsyncStorage, not expo-sqlite, so online changes ship as OTA updates. Email sign-in uses 6-digit codes, which need `{{ .Token }}` in the Supabase email templates and custom SMTP for addresses outside the project team.
