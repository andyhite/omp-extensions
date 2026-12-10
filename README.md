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

## Adding a plugin

1. Create `plugins/<name>/` with a `package.json`:

   ```json
   {
   	"name": "<name>",
   	"version": "0.1.0",
   	"description": "What it does",
   	"license": "MIT",
   	"omp": { "extensions": ["./index.ts"] }
   }
   ```

   Skills, commands, tools, hooks and `.mcp.json` can sit alongside it in their conventional directories.

2. Add an entry to `.omp-plugin/marketplace.json`. Bare-name sources resolve under `./plugins`:

   ```json
   { "name": "<name>", "description": "What it does", "source": "<name>" }
   ```

3. Test locally from a checkout:

   ```
   /marketplace add ./
   /marketplace install <name>@andyhite
   ```

4. Add a row to the table above.

## License

[MIT](LICENSE)
