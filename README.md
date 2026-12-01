# Tabby Home Custom — plugin for Tabby

**English** · [Русский](https://github.com/cuppy-tappy/home-custom/blob/main/README.ru.md)

> **This plugin is an extended fork of [tabby-home](https://www.npmjs.com/package/tabby-home) by its original author. All core functionality belongs to them — this fork adds extra features on top.**

A home tab for [Tabby](https://tabby.sh) with all your SSH, Telnet and Serial connections in one place: groups with colors, fast search, MultiExec across several servers and jump hosts.

## What's new in 1.4.1

A small update with fixes after 1.4.0.

- **Tag suggestions stay open when you use the mouse** — type `/` and click `tag:` (or `group:`, `user:`, `type:`) in the list: the existing values now stay on screen so you can pick one. Before, the list flashed for a moment and disappeared — only `Tab` / `Enter` worked.
- **Readable hints in the editors** — the small grey hints in the host and group editors (`(comma separated)`, `From group: …`, `(optional)`, the key and "SSH only" notes) were almost invisible in dark themes. Now they are as readable as the jump host hints.
- **Right-click on a group** — opens the group menu (Color, Edit, Delete), the same as the ⋮ button. Before, only hosts had a right-click menu.
- **Menus in Recent are no longer cut off** — the ⋮ menu of a host in the collapsed Recent row was clipped by the row; now it opens in full.
- **New demo** — the video and screenshots below show tags on cards, search suggestions and a jump host chain: adding a second hop and swapping the order.

Updating from 1.3.x or earlier? Read the 1.4.0 notes below first.

## What's new in 1.4.0

> [!WARNING]
> **Updating from 1.3.x or earlier.** Older versions saved every jump host as a "… (jump)" profile in Tabby's `config.yaml` — a separate copy for each host behind it, and **with the jump host password in plain text** if the password was stored in the Vault.
>
> - On the first start, 1.4.0 removes these copies (profile ids starting with `connection-manager:jump:`). Your hosts, groups, Vault credentials and your own Tabby profiles are not touched. A "(jump)" profile that one of your own profiles uses as its jump host is kept.
> - **Change those jump host passwords** if your `config.yaml` was synced (Config sync), backed up or shared: the old file still contains them.
> - Older versions also put the host password and key passphrase into the tab data Tabby keeps for "restore tabs on start" (plain local storage). On the first start 1.4.0 moves them into Tabby's own encrypted SSH password storage and removes them from there.
> - Tabs restored from the previous session keep working, everything else carries over as is — no action needed.

- **No more "(jump)" profiles in config.yaml** — jump host profiles now live in memory only, one per jump host, grouped under "Tabby Home · jump hosts" in Settings → Profiles and hidden from the profile selector. They are never written to `config.yaml`, the Config file editor or Config sync.
- **Passwords stay in the Vault** — passwords and key passphrases are no longer put into the tab profile (which Tabby keeps in plain local storage to restore tabs). They go to Tabby's own SSH password storage in the Vault, so restored and duplicated tabs log in without asking. **Key passphrases now actually work** — before, Tabby ignored the saved passphrase and asked for it every time.
- **Compact view** — a third view mode next to Grid and List: smaller cards, more hosts on one screen, long names wrap instead of being cut off. The chosen view is saved and restored after a restart. Thanks to [@bumfuzzleme](https://github.com/bumfuzzleme) ([#2](https://github.com/cuppy-tappy/home-custom/pull/2)).
- **Tab hotkeys in the search box** — the search box is focused when Home opens, and Tabby's tab hotkeys now work while you type in it ([#2](https://github.com/cuppy-tappy/home-custom/pull/2)).
- **Tags are back** — the host editor has the **Tags** field again, so `tag:` search works for hosts you create or edit. Tags saved as a plain string in older configs are recognized too.
- **Group tags** — give a group tags (e.g. `prod`) and every host in it gets them in search, on top of its own tags. The host editor shows which tags come from the group.
- **Several jump hosts** — **Connection Type → Via Jump Host** now has a list: **+ Add jump host**, reorder with the arrows, remove with ×. Each hop is a host from your list or entered manually (with its own login). Below the list you see the whole path, e.g. `You → ops@edge → admin@bastion:2200 → deploy@app-01`, exactly as the plugin connects; loops are flagged.
- **Tags are visible** — tags are shown on host and group cards, in the list view and in search results; tags that come from the group have a dashed outline and a folder icon, the tag you search for is highlighted.
- **Smarter search suggestions** — type `/` and keep typing to filter commands (`/ta` → `tag:`, `Tab` inserts it). After `tag:`, `group:`, `user:` or `type:` you get the existing values with host counts.
- **Keyboard shortcuts fixed** — `Esc`, `Ctrl/Cmd + A`, `Enter`, `Delete` and `Backspace` now work after clicking a card or empty space, not only while something inside the panel has focus.
- **Safer import** — re-importing a backup no longer duplicates hosts and groups (identical ones are skipped and reported), jump host links survive the import, and a broken file changes nothing.
- **Open source build** — the plugin is now built from the TypeScript sources in `src/`, so fixes and pull requests are made in readable code instead of the bundled `dist/index.js`.

## Demo

[![Tabby Home Custom demo — click to watch the full-quality video](https://raw.githubusercontent.com/cuppy-tappy/home-custom/main/docs/home-custom-demo-en.gif)](https://github.com/cuppy-tappy/home-custom/blob/main/docs/home-custom-demo-en.mp4)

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

## Features

### Organize

![Groups with colors and live status](https://raw.githubusercontent.com/cuppy-tappy/home-custom/main/docs/screens/groups-en.jpg)

| Feature | What it does |
|---|---|
| **Groups** | Folders for hosts: click a group to open it, `Backspace` or the mouse back button goes back; right-click or ⋮ for Color, Edit, Delete |
| **Tags** | Comma-separated tags on hosts and groups (`prod, web`); a host also gets the tags of its group. Shown on cards and in lists (group tags with a dashed outline); find them with `tag:` |
| **Group colors** | 8 palette colors (Blue, Teal, Red, Amber, Purple, Pink, Green, Gray): a colored folder and stripe on the group, a matching dot on its hosts in Recent, search and MultiExec |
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
| **Jump host** | **Connection Type → Via Jump Host** → **+ Add jump host** for every hop, in connection order (↑ ↓ to reorder). A hop is a host from the list or entered manually; the full path is shown below |
| **Copy SSH command** | A ready command, with `-J 'hop1,hop2'` for jump hosts; credentials are never included |
| **Vault** | Password, private key path and passphrase are stored encrypted in Tabby's vault; at connect time they are handed to Tabby's own SSH password storage, never written in plain text |
| **Bulk edit** | Select several hosts → **Edit** to change the username and/or password on all of them |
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

## License

MIT
