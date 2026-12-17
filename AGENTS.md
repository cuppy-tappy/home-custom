# AGENTS.md

Notes for anyone (people and AI coding agents) who works on this repository.

**Tabby Home Custom** is a plugin for [Tabby](https://tabby.sh): a home tab with SSH / Telnet / Serial
connections, groups, search, MultiExec and jump host chains. Angular 15 (JIT, Tabby's own runtime),
TypeScript, webpack 5. Published to npm as `tabby-home-custom`.

## What you may change

Pull requests change **only these**:

- `src/` — the plugin code;
- `test/` — unit tests;
- `MIGRATION.md`, `MIGRATION.ru.md` and the feature description in `README.md` / `README.ru.md`, when the change needs it.

**The maintainer only** (do not touch, even if it looks outdated — mention it in the pull request instead):

- `dist/` — rebuilt by the maintainer before a release (a committed bundle from a pull request only causes conflicts);
- `package.json`, `package-lock.json` — version and dependencies;
- the "What's new" sections of the READMEs, tags and releases;
- `.github/`, `docs/` (video, GIF, screenshots), `LICENSE`, this file.

Every change is merged only after the maintainer's review.

## Project structure

| Path | What it is |
|---|---|
| `src/index.ts` | Angular module; startup tasks (jump profile cleanup, moving old secrets out of tab recovery) |
| `src/services/connectionManager.service.ts` | Hosts, groups, Vault credentials, building Tabby profiles, connecting, import / export |
| `src/components/` | UI: `connectionPanel` (the home tab), `hostEditor`, `groupEditor`, `multiExecTab` — `.ts` + `.html` + `.scss` each |
| `src/jumpChain.ts` | Jump host chain rules — shared by connecting, "Copy SSH command" and the editor's path |
| `src/sshSecrets.ts` | Entries of Tabby's own SSH password storage in the Vault |
| `src/search.ts`, `src/importMerge.ts`, `src/groupColors.ts`, `src/reorder.ts` | Search queries, merging an imported JSON file, the group color palette, the order of groups |
| `src/api.ts` | Shared types (`ManagedHost`, `HostGroup`, `JumpHostConfig`, `HostCredentials`) |
| `test/*.test.ts` | Unit tests for the files above that have no Angular / Tabby imports |
| `dist/` | Built bundle that npm publishes (maintainer only) |
| `docs/` | README video, GIF and screenshots |

## Build and test

```bash
npm ci
npm run build   # → dist/ (to try your change; do not commit it)
npm test        # unit tests (tsc → .test-build, node --test)
```

Both must pass before a pull request.

## Rules

- **Secrets only in the Vault.** Passwords, key passphrases and private key paths go to Tabby's Vault
  (`connection-manager:credentials` and Tabby's own `ssh:password` / `ssh:key-passphrase` entries).
  Never put them into `config.yaml`, profiles, tab recovery data, logs or exports.
- **Jump host profiles live in memory only** (`connection-manager:jump:*`) and are filtered out when
  the config is saved — keep it that way.
- **One place for chain rules:** a change in how hops are resolved goes into `src/jumpChain.ts`, not into one caller.
- **Theme-aware styles:** use `var(--bs-body-color)`, `var(--bs-body-bg)`, `var(--bs-primary)` and `color-mix(...)`
  instead of fixed colors, and check both a dark and a light theme.
- Keep changes small and focused; do not reformat unrelated code.
- Logic without Angular / Tabby imports goes into a plain `.ts` file in `src/` with a test in `test/`.

## Trying it in Tabby without touching your own setup

Start a second Tabby with its own config folder (`TABBY_CONFIG_DIRECTORY`) and data folder (`--user-data-dir`),
and copy the build into that data folder's `plugins`. Your own Tabby, its config and plugins stay as they are.
Use test servers and test passwords only.

macOS / Linux:

```bash
T=/tmp/tabby-test
mkdir -p "$T/config" "$T/userdata/plugins/node_modules/tabby-home-custom"
cp -r package.json dist "$T/userdata/plugins/node_modules/tabby-home-custom/"
TABBY_CONFIG_DIRECTORY="$T/config" <tabby> --user-data-dir="$T/userdata"
```

Windows (PowerShell):

```powershell
$T = "$env:TEMP\tabby-test"
New-Item -ItemType Directory -Force "$T\config", "$T\userdata\plugins\node_modules\tabby-home-custom" | Out-Null
Copy-Item -Recurse package.json, dist "$T\userdata\plugins\node_modules\tabby-home-custom\"
$env:TABBY_CONFIG_DIRECTORY = "$T\config"; & <tabby> --user-data-dir="$T\userdata"
```

`<tabby>` is the Tabby executable: on macOS `/Applications/Tabby.app/Contents/MacOS/Tabby`, on Windows usually
`"$env:LOCALAPPDATA\Programs\Tabby\Tabby.exe"`, on Linux `tabby` (deb / rpm) or the AppImage file.
After a new build, copy `dist` again and restart that Tabby.
