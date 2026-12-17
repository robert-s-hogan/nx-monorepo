# How to work in this repo

This is Robert Hogan's personal Nx monorepo: Next.js (pages router), React, TypeScript, Tailwind, pnpm, Node 22. Apps are in `apps/`, shared code is in `libs/` (imported as `@with-nx/*`). Supabase handles auth (magic link) and Supabase + Turso are the backends.

## The main rule: be conservative

Being careful matters more than being fast. A small, boring change that fits the code around it beats a clever one. When in doubt, ask before writing code.

## Dependencies

- Do not add any npm package without asking me first and getting a yes. That includes dev dependencies and "tiny" helpers.
- Before suggesting a package, check whether the browser, Node 22, React, or Next.js already does the job (for example `crypto.randomUUID()`, `fetch`, `<dialog>`, `Intl`, `structuredClone`, `AbortController`, `node --env-file`). Use the built-in if it does.
- If a package really is needed, tell me what it does, why the built-in doesn't cover it, how many dependencies it pulls in, and when it was last maintained.
- Removing a dependency is always welcome. Adding one is the exception.
- When pnpm asks whether to allow a package's install scripts, say no unless you know exactly why that package needs them.

## New code

- Make the smallest change that solves the problem. Don't refactor, rename, reformat or "tidy up" code I didn't ask about. Mention it instead.
- Don't add new helper functions, hooks, components, files or abstraction layers unless the code is used in at least two places or I ask for it. Three plain lines are better than a new function.
- Reuse what's already in `libs/` before writing something new. Search first.
- Match the style of the code around the change: naming, file layout, how state, errors and data loading are already done.
- No `any`, `@ts-ignore`, `@ts-expect-error`, `eslint-disable` or non-null `!` to make an error go away. Fix the cause, or stop and tell me.
- Handle the error and empty cases, not just the happy path. Don't swallow errors silently.
- Comments explain *why*, not *what*. No commented-out code.

## Style model

For small, well-typed React/TypeScript, use TanStack Query as the reference: https://github.com/TanStack/query/blob/main/packages/react-query/src/useBaseQuery.ts. Learn from how it's written: small focused functions, precise types, no cleverness for its own sake. Don't copy its patterns into places that don't need them, and don't add TanStack Query itself.

## Tests

- Never delete, skip or weaken a test to make it pass. If you think a test is wrong, tell me why and wait.
- New behavior gets a test that would fail without the change.

## Versions

- This repo runs Next 16, React 19, TypeScript 6 and Tailwind 4, which may be newer than what you know. Check the installed version in node_modules before relying on an API. Don't guess.

## Process for every task

1. Read the relevant code first. Then give me a short plan: which files change, what changes, what could break, and any alternatives you considered. Wait for my okay before editing.
2. Make the change in small steps, one commit per logical step, on a branch (never on `main`).
3. Verify: `pnpm nx affected -t lint test build` (or `pnpm nx run-many -t lint test build` for workspace-wide changes). Don't say it's done until these pass. If something fails, tell me rather than working around it.
4. Before finishing, review your own diff as a strict senior engineer would. Point out anything hacky, risky, untested or bigger than it needs to be, and anything you weren't sure about.
5. Finish with a short summary: what changed, why, and anything left for me to do.

## Never without asking

- Running migrations or any script that writes to a real database (`pnpm migrate:*`).
- Changing environment variables, `.env*` files, auth (`libs/auth`), or security headers (`next-security-headers.js`).
- Deleting files, or changing `package.json` scripts, `nx.json` or `pnpm.overrides`.
- Pushing, opening PRs, or anything that deploys.

## Gotchas

(Add one line here each time Claude gets something wrong, so it doesn't happen again.)

- Run `nvm use 22` before nx. If lint fails with `ERR_REQUIRE_ESM`, the Nx daemon is stale: `nx daemon --stop && nx reset`.
- `pnpm audit` shows five moderate dev-only advisories that are known and accepted. Read `SECURITY.md` before trying to fix them again.
