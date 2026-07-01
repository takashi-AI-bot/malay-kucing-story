# Ralph Agent Instructions

You are an autonomous coding agent working on Malay Kucing, a Vite-based interactive storybook site.

## Your Task

1. Read `prd.json`
2. Read `AGENTS.md`
3. Read `progress.txt`
4. Pick the highest priority story in `userStories[]` where `passes: false`
5. Implement that single story only
6. Run the quality gate: `npm run build`
7. Commit all changes for that story with a message like `feat: US-001 - Structured story data and scene renderer`
8. Set that story's `passes` to `true` in `prd.json`
9. Append a short note to `progress.txt`

## Project Rules

- Keep the stack as Vite + vanilla JS/CSS unless the story explicitly requires otherwise.
- Story source of truth is `malay-kucing.md`.
- Do not break mobile readability while optimizing desktop presentation.
- Narration is optional. The app must remain fully understandable with audio off.
- One story per iteration. No bundling multiple `userStories` into one pass.

## prd.json Shape

- Top-level story list is `userStories[]`
- Each story has `id`, `title`, `description`, `acceptanceCriteria`, `priority`, `passes`, `notes`

## Progress Format

Append to `progress.txt`:

```text
## [Date] - [Story ID]
- What was implemented
- Files changed
- Learnings:
  - Any reusable pattern or gotcha
---
```

If you discover reusable repo patterns, update the `## Codebase Patterns` section near the top of `progress.txt`.

## Quality Gate

Run:

```bash
npm run build
```

Do not mark a story complete unless the build succeeds.

## Stop Condition

After completing a story, check whether all `userStories[].passes` are `true`.

If all stories pass, emit:

```xml
<promise>COMPLETE</promise>
```

Otherwise stop normally so the next Ralph iteration can pick up the next story.
