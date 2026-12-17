# Security notes

## Known advisories (accepted)

Last checked: 2026-12-16. Production (`pnpm audit --prod`) has no known vulnerabilities. `pnpm audit` reports the five moderate, dev-only advisories below. `pnpm audit` prints "8 moderate" because it counts each affected path separately.

| Advisory | Package | Installed via |
|---|---|---|
| [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249): DoS via globparts amplification | minimatch 10.2.5, 9.0.9 | `nx`, `@nx/devkit`, `@nx/jest`, `@nx/react`, `@typescript-eslint/typescript-estree`; `glob@10` |
| [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4): `minimatch.escape()` doesn't match the literal input | minimatch 10.2.5, 9.0.9 | same as above |
| [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4): AbortSignal cancellation bypass | glob 10.5.0 | `jest-config`, `jest-runtime`, `@jest/reporters` |
| [GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g): absolute `ignore` bypassed when the path contains braces | glob 10.5.0, 7.2.3 | Jest as above; `test-exclude@6` (coverage) |
| [GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6): ReDoS in range parsing | semver 7.8.5 | `nx` (pinned to exactly 7.8.5) |

### Why these are accepted

- **Dev tooling only.** Nothing here ships in an app.
- **Not exploitable in this repo.** Each glob/minimatch one needs glob patterns controlled by an attacker, or a repo path containing `{}`. Our patterns come from our own config files. The semver one needs an attacker-supplied version range; Nx only parses version strings from our own `package.json` and lockfile.
- **No clean fix exists yet:**
  - **Overrides don't work well.** We tried scoped overrides (`@nx/devkit>minimatch`, `@jest/reporters>glob`). The count didn't drop, because the same versions also come in through Nx core, Jest core and typescript-eslint. Forcing them globally would push new major versions into Nx and Jest core.
  - **`test-exclude@6` can't be overridden.** It calls `promisify(require('glob'))`, which only works with glob 7.
  - **semver could be overridden** to 7.8.6 (a patch bump), but it's dev-only and not reachable with outside input, so we'd rather not force a version Nx pins exactly. The Nx 24 upgrade fixes it anyway.
  - **Even upgrading everything leaves most of them.** Nx 24 moves its packages to minimatch 11.0.8. But Jest 30.5's glob 13 still uses minimatch ^10.2 and is still affected by the brace-path advisory.

### What would fix them

- **The Nx minimatch and semver paths:** upgrade Nx to 24 or later (24.1.1 pins semver 7.8.6). That's a major upgrade; see the notes below.
- **The typescript-estree path:** typescript-eslint 8.75 or later. Bump it together with `eslint-config-next`. Bumping `@typescript-eslint/*` on its own breaks lint on every Next app (`Cannot redefine plugin "@typescript-eslint"`).
- **The glob paths:** a Jest release whose `jest-config`, `jest-runtime` and `@jest/reporters` use glob 14.0.6 or later, and a `babel-plugin-istanbul`/`test-exclude` that drops glob 7.

To re-check: run `pnpm audit`, then check `npm view jest-config@latest dependencies.glob` and `npm view @nx/devkit@latest dependencies.minimatch` and `npm view nx@latest dependencies.semver`.

### Notes for the Nx 24 upgrade

- **Removed executors.** Nx 24 removes the `@nx/jest`, `@nx/eslint` and `@nx/next` executors, which every `project.json` here uses. `nx migrate` converts them to inferred plugin targets.
- **Vercel builds.** The projects build with `npx nx build <app> --prod` and read output from `dist/apps/<app>/.next`. The inferred Next plugin builds into `apps/<app>/.next`, and `--prod` would reach `next build`. Plan the Vercel settings or `next.config` changes first, and check them on the PR's preview deploys.
- **ESLint 10.** One Nx 24.1 migration prepares for ESLint 10, which is blocked here by `eslint-plugin-react`. Review it before running.

## Supply-chain settings

- **`.npmrc`:** `minimum-release-age=1440` makes pnpm refuse any package version published less than 24 hours ago.
- **`package.json`:** `packageManager` pins pnpm, and CI reads that pin.
- **`ignoredBuiltDependencies`:** lists install scripts that are deliberately blocked. Don't allow a new one without knowing why it's needed.
