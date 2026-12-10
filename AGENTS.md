# omp-extensions

An omp plugin marketplace: the catalog plus the plugins it lists. TypeScript, run with Bun. Never use npm, npx or node.

## Build, test, verify

- **Install:** `bun install`. Commit `bun.lock` whenever dependencies change; the check installs with `--frozen-lockfile` and fails on a stale lockfile.
- **Build:** no build step. omp loads each plugin's `.ts` entry files directly.
- **Test:** `bun test` (all tests) or `bun test plugins/<name>` (one plugin).
- **Type-check:** `bunx tsc --noEmit`.
- **Verify:** `bun run check` runs the frozen install, then `tsc --noEmit`, then `bun test`. Work is done only when it exits 0. Roundhouse runs this same command before landing anything on `main`.

## Layout

```
.omp-plugin/marketplace.json   catalog (marketplace name: andyhite)
plugins/<name>/
  package.json                 "name": "<name>", "omp": { "extensions": ["./index.ts"] }
  index.ts                     export default function (pi: ExtensionAPI) { … }
  *.test.ts                    bun:test tests for this plugin
test/marketplace.test.ts       keeps the catalog and plugins/ in sync
```

The root `package.json` is a Bun workspace over `plugins/*`.

## Rules

- One plugin per directory under `plugins/`. Each plugin needs a catalog entry `{ "name": "<name>", "description": "…", "source": "<name>" }` with a bare-name `source`, and the `package.json` `name` must match. `test/marketplace.test.ts` fails if any of this drifts.
- Plugin names: lowercase ASCII letters, digits, `-` and `.`; must start and end with a letter or digit; at most 64 characters.
- Import omp only as types: `import type { ExtensionAPI } from "@oh-my-pi/pi-coding-agent"`. It's a root dev dependency, and omp supplies it at runtime.
- Each plugin with logic ships `*.test.ts` tests beside its code.
- Adding or removing a plugin also updates the Plugins table in `README.md`.
- Extension API reference: `omp://skills/authoring-extensions.md`. Catalog format: `omp://skills/authoring-marketplaces.md`.
