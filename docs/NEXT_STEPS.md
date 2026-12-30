# Next steps and working checklists

The living to-do list of the project. **Claude Code reads it at the start of every session** (see `CLAUDE.md`). It reminds Nikita of open items, checks that the agreed workflow is followed, and ticks items off here when they are done, through a PR like any other change.

Current milestone: **M0** (`ROADMAP.md`). Class-10 target: a walking skeleton (`ROADMAP.md`, M3). Supervisor topics: private Notion page. Last updated: 2026-12-22 (skeleton done; review fixes planned).

## A. One-time setup (before or with the first code PR)

- [x] `main` accepts merges only when CI is green (branch protection / ruleset): set up by Nikita.
- [ ] Clone the repository locally and open it in Cursor and in Claude Code.
- [ ] `gh auth login` in the terminal, so Claude Code can read PRs and post comments.
- [ ] Run `/install-github-app` in Claude Code: install the Claude GitHub App, store the token as a **repository secret** (never in a file), and add the review workflow.
- [ ] Configure the automatic review:
  - it runs on every PR (opened and updated);
  - it writes its comments in English;
  - it reviews against `docs/04-requirements.md`, `docs/05-detailed-design.md` and `CONTRIBUTING.md`.
- [ ] Check the full cycle on a tiny PR: CI runs, Claude posts a review, and merge is blocked until CI is green.
- [ ] Confirm the estimated class dates in `COURSE_DELIVERABLES.md` (classes are weekly on Wednesdays; class 7 is on 2026-12-09) and check for holiday breaks.

## B. M0: spikes and skeleton (in this order)

Spikes are short, time-boxed checks. Their code may be thrown away; the **result is written down** in `CONTEXT.md` or an ADR.

🛑 marks a stop point: take it to the Claude Code mentor before going on. Between stop points the Cursor agent teaches during the work.

- [x] Plan the skeleton with the mentor: modules, folders, tooling (2026-12-11: one package, modules in `src/modules/`).
- [x] Repository skeleton on `chore/repo-skeleton`: TypeScript strict, ESLint and Prettier, Vitest with one test, Docker Compose with PostgreSQL + pgvector, `.env.example`, a GitHub Actions CI with lint, typecheck and tests (PR #6).
- [x] 🛑 Review of the skeleton PR (2026-12-22, after the merge; next time: before the merge).
- [ ] Fixes from the skeleton review, one small PR `chore/skeleton-review-fixes`:
  - ESLint with type information (`recommendedTypeChecked`), so that a forgotten `await` (`no-floating-promises`) fails the lint;
  - a "Getting started" section in `README.md`: Node version, `npm ci`, `.env` from `.env.example`, `docker compose up -d`, `npm test`;
  - `docker-compose.yml`: a clear error when `.env` is missing (`${VAR:?…}`);
  - one decision-log entry in `docs/CONTEXT.md` for the tool versions (Node 26, TypeScript 6.0, pgvector 0.8.7, host port 5433) and when to revisit them.
- [ ] 🛑 Set up the Claude auto-review and the "CI must be green" rule together (§A).
- [ ] Spike 1: one OpenRouter call. Do token usage and cost fields come back?
- [ ] 🛑 Design spike 2 with the mentor: datasets, candidate models, grading.
- [ ] Spike 2: a mini-matrix of about 50 cases × 2–4 candidate models: cost per case, the accuracy gap, and the variance needed to size the experiment. Possibly 2–3 datasets.
- [ ] 🛑 Discuss the spike-2 results: choose the model pair and the dataset; decide the open questions the spikes answer.
- [ ] 🛑 M0 milestone review and interview; update the learning log.
- Spike 3 (Jev) when there is time: not needed for the walking skeleton. Spikes 4 and 5 moved to M3 (`CONTEXT.md`, 2026-12-05).

## B2. After M0: the rest of the walking skeleton (no fixed dates; the order matters)

- [ ] 🛑 Before coding: the request lifecycle through the gateway.
- [ ] Gateway: a pinned-model request passes through; tenants; one trace per request in the database (R1, R3).
- [ ] 🛑 Before coding: timeouts, retries, backoff and jitter.
- [ ] Providers: timeouts and retries; the fake provider and its tests (R2).
- [ ] Router-lite: the tool rule, the rules strategy and the fallback; `model: "auto"` (part of R4). 🛑 Review.
- [ ] AI Second Brain answers through Triage (R9). Demo. 🛑 Review and interview.

## C. Checklist for every PR

1. **Before coding:** is this task in the current milestone? For 🔴 parts, has the approach been discussed with the mentor?
2. **Branch:** a short branch named after the task (`feat/…`, `fix/…`, `docs/…`, `spike/…`, `chore/…`). One task per PR, ideally 100–300 changed lines.
3. **Before every commit:** run `git status` and `git diff`, add files explicitly, and write the message in the Conventional Commits format.
4. **PR:** fill in the template (Purpose, Change, Evidence, Review request).
5. **Review:** read every comment from the automatic Claude review. For each one, either push a fixing commit or reply with the reason you don't change it. **Never merge without reading the review.**
6. **Merge** only when CI is green and every comment is resolved. Then run `git switch main && git pull` and delete the branch.

## D. Checklist for the end of every milestone

1. The "done when" condition from `ROADMAP.md` is met and shown in a short demo.
2. Deep review with Claude Code of everything written in the milestone, against the requirements, the design and the invariants.
3. Milestone interview on the 🔴 topics (one question at a time).
4. The learning log is updated, including the topics to repeat.
5. ADRs and `CONTEXT.md` are updated for the decisions made. This file moves to the next milestone.
