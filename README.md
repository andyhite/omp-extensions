# omp-extensions

A marketplace of small [omp](https://github.com/can1357/oh-my-pi) extensions.

## Install

Add the marketplace once:

```
/marketplace add andyhite/omp-extensions
```

Then install a plugin by name:

```
/marketplace install <plugin>@andyhite
```

Pull catalog updates with `/marketplace update andyhite`.

CLI equivalent:

```sh
omp plugin marketplace add andyhite/omp-extensions
omp plugin install <plugin>@andyhite
```

## Plugins

| Plugin | Description |
| ------ | ----------- |
| _none yet_ | |

## Development

Needs [Bun](https://bun.sh). Extensions are TypeScript, run by omp directly (no build step).

```
.omp-plugin/marketplace.json   catalog: one entry per plugin
plugins/<name>/
  package.json                 name matches the catalog entry; omp.extensions lists entry files
  index.ts                     export default function (pi: ExtensionAPI) { … }
  *.test.ts                    bun tests (optional)
  skills/ commands/ tools/ …   other conventional plugin content (optional)
test/marketplace.test.ts       keeps the catalog and plugins/ in sync
```

The root is a Bun workspace over `plugins/*`. `@oh-my-pi/pi-coding-agent` is a root dev dependency, for types only (`import type`); omp provides it at runtime.

```sh
bun install
bun run check   # frozen install, tsc --noEmit, bun test
```

### Adding a plugin

1. Create `plugins/<name>/package.json`:

   ```json
   {
   	"name": "<name>",
   	"version": "0.1.0",
   	"private": true,
   	"type": "module",
   	"description": "What it does",
   	"license": "MIT",
   	"omp": { "extensions": ["./index.ts"] }
   }
   ```

2. Write `plugins/<name>/index.ts`:

   ```ts
   import type { ExtensionAPI } from "@oh-my-pi/pi-coding-agent";

   export default function (pi: ExtensionAPI) {
   	// pi.registerCommand(…), pi.registerTool(…), pi.on(…)
   }
   ```

3. Add a catalog entry to `.omp-plugin/marketplace.json`. The source is the bare directory name, resolved under `./plugins`:

   ```json
   { "name": "<name>", "description": "What it does", "source": "<name>" }
   ```

4. Run `bun install && bun run check`.
5. Try it from this checkout: `/marketplace add ./`, then `/marketplace install <name>@andyhite`.
6. Add a row to the Plugins table.

## License

[MIT](LICENSE)
