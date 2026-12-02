# Moving to Tabby Home Custom from MobaXterm, Xshell, Termius and others

**English** · [Русский](https://github.com/cuppy-tappy/home-custom/blob/main/MIGRATION.ru.md) · [Back to README](https://github.com/cuppy-tappy/home-custom/blob/main/README.md)

There is no built-in converter, but your sessions can be brought over with a small script — and an AI assistant can write that script for you. The idea: **the AI writes the converter, you run it on your own computer**, so your real addresses never leave it.

1. **Already have `~/.ssh/config`?** Tabby itself lists those hosts in its profile selector, nothing to convert. To have them in Tabby Home with groups and tags, use the steps below with `~/.ssh/config` as the source.
2. **Export your sessions** from the old client. The format depends on the client — for example MobaXterm can export sessions to a `.mxtsessions` file, Xshell keeps each session as a `.xsh` file. Check your client's documentation.
3. **Make a sample with fake data:** copy 2–3 sessions from the export and replace names, addresses and user names with made-up ones.
4. **Ask your AI assistant** with the prompt below, paste your fake sample and the format example.
5. **Read the script before running it**, then run it on your real export. It writes `tabby-home-import.json`.
6. **Import:** Tabby Home → **Import** (the file icon at the top) → choose the file. Hosts that already exist are skipped, so you can run the import again after fixing the script.
7. **Passwords and keys** are not in the file: set them in **Edit** (they are stored encrypted in Tabby's Vault), or leave **Auth type: None** and let Tabby ask on the first connection.

Format of the import file (`id`s only link groups, hosts and jump hosts inside the file; for `serial` the `host` is the port and `port` is the baud rate):

<!-- import-example: checked by test/importMerge.test.ts -->
```json
{
  "version": 1,
  "groups": [
    { "id": "g-prod", "name": "Production", "color": "red", "tags": ["prod"] }
  ],
  "hosts": [
    { "id": "h-bastion", "name": "bastion", "type": "ssh", "host": "bastion.example.net", "port": 2200, "username": "admin", "groupId": "g-prod" },
    { "id": "h-app", "name": "app-01", "type": "ssh", "host": "10.20.0.15", "port": 22, "username": "deploy", "groupId": "g-prod", "tags": ["web"],
      "jumpHost": { "enabled": true, "mode": "existing", "hostId": "h-bastion" } },
    { "id": "h-switch", "name": "core-switch", "type": "telnet", "host": "10.0.0.2", "port": 23 },
    { "id": "h-console", "name": "console", "type": "serial", "host": "/dev/ttyUSB0", "port": 115200 }
  ]
}
```

Prompt for your AI assistant:

```text
Write a script (Python 3, standard library only) that converts my session export from
<MobaXterm / Xshell / Termius / ~/.ssh/config / ...> into a JSON file for the Tabby Home Custom plugin.
I will run the script myself on my computer. I am NOT sending you my real data — this is a sample
in the same format with made-up values:

<paste your fake sample here>

The output file is tabby-home-import.json in this format:

<paste the format example from the Tabby Home Custom MIGRATION.md here>

Rules:
- one host per session; "type" is "ssh", "telnet" or "serial" (serial: "host" is the port, e.g. COM3, "port" is the baud rate);
- folders of the source become "groups", each host's "groupId" points to its group; ids only need to be unique inside the file;
- a session that goes through a jump host / gateway: add the jump host as a host too and set
  "jumpHost": { "enabled": true, "mode": "existing", "hostId": "<its id>" };
- port 22 when it is missing; never write passwords, passphrases or keys to the output;
- skip sessions of other types (RDP, VNC, ...) and print what was skipped;
- at the end print how many groups and hosts were written.
```

> [!CAUTION]
> Never paste passwords or keys into an AI chat. If you paste a real export instead of a fake sample, you share your addresses, user names and network layout with that service — that is your decision and your risk.
