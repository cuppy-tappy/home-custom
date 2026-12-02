# Tabby Home Custom — plugin for Tabby

**English** · [Русский](https://github.com/cuppy-tappy/home-custom/blob/main/README.ru.md)

> **This plugin is an extended fork of [tabby-home](https://www.npmjs.com/package/tabby-home) by its original author. All core functionality belongs to them — this fork adds extra features on top.**

A home tab for [Tabby](https://tabby.sh) with all your SSH, Telnet and Serial connections in one place: groups with colors, fast search, MultiExec across several servers and jump hosts.

- **All connections in one tab** — SSH, Telnet and Serial hosts in groups with colors and tags; Grid, Compact or List view.
- **Find anything fast** — type a name or `tag:prod`, `group:`, `user:`, `type:`; suggestions show what exists.
- **Jump host chains** — any number of hops, the full path in the editor and a ready `ssh -J` command.
- **MultiExec** — type once, run on several servers at the same time.
- **Passwords stay encrypted** — in Tabby's Vault, never in `config.yaml`.

## Demo

[![Tabby Home Custom demo — click to watch the full-quality video](https://raw.githubusercontent.com/cuppy-tappy/home-custom/main/docs/home-custom-demo-en.gif)](https://github.com/cuppy-tappy/home-custom/blob/main/docs/home-custom-demo-en.mp4)

## What's new in 1.5.0

Connections through jump hosts are more reliable, passwords stay in sync with Tabby, and the home tab got a fresh look.

- **No more frozen tabs** — every tab now opens its own SSH connection, like `ssh` or MobaXterm. Before, tabs to the same host (and all hosts behind one jump host) shared one connection: if it stalled, every tab on it froze, new tabs stayed empty with a red dot, and only restarting Tabby helped.
- **Connection timeout** — a host or jump host that does not answer now ends with a clear **Connection timeout** error instead of an empty tab, and **Reconnect** works without restarting Tabby.
- **The path is shown while connecting** — a tab that goes through jump hosts starts with `Tabby Home  Jump path: You → ops@bastion → deploy@app-01`, so you can see which hop it stopped at.
- **Passwords saved in Tabby are kept** — a password you type in Tabby's own prompt with **Save password** is no longer overwritten by the plugin; after a successful login it is also copied into the host's settings in Tabby Home. Saving a host in the editor updates Tabby's copy. The passwords of a jump host chain are written to the Vault in one go, so one of them no longer gets lost.
- **See the password Tabby keeps** — with **Auth type: None** the host editor shows whether Tabby already has a saved password for this login (it is used when you connect), with a **Forget** button.
- **Tabs in group colors** — a host from a colored group opens in a tab with a bar in the group color, on inactive tabs too, so you see at a glance which group each open tab belongs to.
- **Fresh look** — cards have a soft gradient and glow on hover; groups glow in their own color; the editor dialogs glow softly as well.

Good to know: every tab is now a separate login, so a server that limits logins per user counts each tab.

Updating from 1.3.x or earlier? Read the [1.4.0 release notes](https://github.com/cuppy-tappy/home-custom/releases/tag/v1.4.0) first. Earlier versions: [all releases](https://github.com/cuppy-tappy/home-custom/releases).

## Installation

1. In Tabby open **Settings → Plugins**.
2. Search for `tabby-home-custom` → **Install**.
3. Restart Tabby — the **Tabby Home** tab opens on startup.

<details>
<summary>Manual installation</summary>

```bash
# macOS
cd ~/Library/Application\ Support/tabby/plugins && npm install tabby-home-custom
# Linux
cd ~/.config/tabby/plugins && npm install tabby-home-custom
# Windows
cd %APPDATA%\tabby\plugins && npm install tabby-home-custom
```

</details>

**Moving from MobaXterm, Xshell, Termius or another client?** See the [migration guide](https://github.com/cuppy-tappy/home-custom/blob/main/MIGRATION.md) — your sessions can be converted to an import file without sending your real addresses anywhere.

## Features

### Organize

![Groups with colors and live status](https://raw.githubusercontent.com/cuppy-tappy/home-custom/main/docs/screens/groups-en.jpg)

| Feature | What it does |
|---|---|
| **Groups** | Folders for hosts: click a group to open it, `Backspace` or the mouse back button goes back; right-click or ⋮ for Color, Edit, Delete |
| **Tags** | Comma-separated tags on hosts and groups (`prod, web`); a host also gets the tags of its group. Shown on cards and in lists (group tags with a dashed outline); find them with `tag:` |
| **Group colors** | 8 palette colors (Blue, Teal, Red, Amber, Purple, Pink, Green, Gray): a colored folder, stripe and glow on the group, a matching dot on its hosts in Recent, search and MultiExec, and a bar in that color on the tabs of its hosts |
| **Move to** | **⋮ → Move to** moves a host — or every selected host — to another group or out of any group |
| **Drag & drop** | Reorder hosts, drop them into a group or into an open MultiExec tab |
| **Grid / Compact / List** | Three view modes; Compact fits more hosts on screen and wraps long names. The choice is remembered |
| **Sort** | Default → Name → Recent first; remembered across groups and restarts |
| **Recent** | The last hosts you connected to, **Show more** expands to 10 |
| **Import / Export** | Back up and restore connections as JSON; hosts and groups that already exist are skipped on import |
| **Theme-aware** | Follows any Tabby color scheme — light, dark or colored |

![Compact view](https://raw.githubusercontent.com/cuppy-tappy/home-custom/main/docs/screens/compact-en.jpg)

### Find

![Search by tag](https://raw.githubusercontent.com/cuppy-tappy/home-custom/main/docs/screens/search-en.jpg)

Type in the search box (`Cmd/Ctrl + F`). `↑` / `↓` + `Enter` connects to a result. Type `/` for the command list — keep typing to filter it (`/ta` → `tag:`), `Tab` inserts. After `tag:`, `group:`, `user:` or `type:` the existing values are suggested with host counts.

| Query | Finds |
|---|---|
| `type:ssh` / `type:telnet` / `type:serial` | Connections of that type |
| `name:web` · `user:admin` · `tag:prod` · `group:dc1` | By name, user, tag or group |
| `web && prod` | All terms (AND) |
| `web \|\| db` | Any term (OR) |

Tabby's tab hotkeys (next / previous tab, tab N, new tab, close tab) keep working while the cursor is in the search box.

### Select

![Selected hosts with bulk actions](https://raw.githubusercontent.com/cuppy-tappy/home-custom/main/docs/screens/select-en.jpg)

| Action | Result |
|---|---|
| `Ctrl + Click` / `Cmd + Click` | Add or remove a host from the selection |
| `Shift + Click` | Select a range |
| **Select** → checkboxes | The same selection, with `Shift` for ranges |
| `Ctrl/Cmd + A` · `Enter` · `Delete` · `Esc` | Select all · connect · delete · clear |
| Click empty space | Clear the selection |
| Right-click | Connect, Open tabs, Export, Copy SSH command, Edit / Bulk edit, Duplicate, Delete |

Checked boxes, highlighted cards and the hosts sent to MultiExec are always the same set.

### Connect

![Copy SSH command from the card menu](https://raw.githubusercontent.com/cuppy-tappy/home-custom/main/docs/screens/ssh-en.jpg)

| Feature | What it does |
|---|---|
| **Connection status** | One click pings every host: `online` / `offline` / `checking` |
| **Jump host** | **Connection Type → Via Jump Host** → **+ Add jump host** for every hop, in connection order (↑ ↓ to reorder). A hop is a host from the list or entered manually; the full path is shown below and at the top of the tab while it connects |
| **Copy SSH command** | A ready command, with `-J 'hop1,hop2'` for jump hosts; credentials are never included |
| **Vault** | Password, private key path and passphrase are stored encrypted in Tabby's vault; at connect time they are handed to Tabby's own SSH password storage, never written in plain text. With Auth type None the editor shows whether Tabby itself has a saved password for the login |
| **Bulk edit** | Select several hosts → **Edit** to change the username and/or password on all of them |
| **Own connection per tab** | Every tab connects on its own (20 s timeout), so one stalled connection does not freeze the others |
| **One Home tab** | The toolbar button and the hotkey focus the existing tab; no empty tabs after a restart |

```bash
ssh admin@db.example.com -p 2222
ssh -J jump@bastion.corp:2200 user@10.1.2.230
```

### MultiExec

![MultiExec: one command in three terminals](https://raw.githubusercontent.com/cuppy-tappy/home-custom/main/docs/screens/multiexec-en.jpg)

Select hosts → **MultiExec** (or drop a host card into a MultiExec tab, or use **Add host…**). Click the broadcast bar and type: every keystroke goes to all targeted terminals at once.

- Panes are laid out automatically to fit the window; drag a pane header to reorder.
- Host chips toggle targets, **All** / **None** select or clear them, **×** removes a host.
- Arrow keys, Home and End are sent the way each terminal expects, so `htop`, `mc` and `vim` work in all panes.

### Hotkey

**Settings → Hotkeys → Tabby Home: Open** (`connection-manager-open`) jumps back to the home tab from anywhere.

## Building from source

Sources are in `src/` (TypeScript components, HTML templates, SCSS styles). The bundle in `dist/` is generated — do not edit it by hand.

```bash
npm ci
npm run build   # writes dist/index.js and dist/index.js.map
npm test        # unit tests: search, jump host chains, Copy SSH command, import
```

Want to change something? Read [AGENTS.md](https://github.com/cuppy-tappy/home-custom/blob/main/AGENTS.md) first: project structure, rules, which files a pull request may change and how to try a build without touching your own Tabby.

## License

MIT
