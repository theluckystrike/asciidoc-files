# AsciiDoc Files

AsciiDoc Files opens `.adoc` and `.asciidoc` files in their own tab. Use the source editor, the rendered preview, or both side by side. The preview uses Asciidoctor.js for headings, tables, admonitions, lists, footnotes and source blocks.

The editor, the preview, cross reference links, code colors and Mermaid diagrams are free. Pro resolves `include::` directives from the vault, adds a side panel with the outline and the links of a document, and exports standalone HTML files.

## Features

<img src="https://raw.githubusercontent.com/theluckystrike/asciidoc-files/HEAD/docs/asciidoc-files.gif" alt="An AsciiDoc file opens in the preview, switches to source and preview side by side, and a cross reference opens the target document" width="720">

### Rendered preview with the theme's look

<img src="https://raw.githubusercontent.com/theluckystrike/asciidoc-files/HEAD/docs/preview.png" alt="The rendered preview of a handbook with a table of contents, a note, a table and a tip" width="720">

Click an `.adoc` file in the file explorer and it opens in the preview. Section titles, tables, admonitions, sidebars, quotes, callouts, keyboard keys and the table of contents use the colors and fonts of your theme, in light and dark mode. Source blocks get the same code colors as Markdown notes.

Asciidoctor warnings, such as a reference to a missing attribute, show in a small list under the preview.

### Source editor with highlighting

<img src="https://raw.githubusercontent.com/theluckystrike/asciidoc-files/HEAD/docs/source.png" alt="Source and preview side by side, with highlighted titles, attributes, blocks and macros on the left" width="720">

The CodeMirror 6 editor highlights titles, attributes, block delimiters, comments, lists, admonition labels, macros and inline marks. Undo and redo work. The file saves as you type. In side by side mode, the preview follows after a short delay.

### Cross references open the target

`<<anchor>>` scrolls the preview to that anchor. `xref:other.adoc#section[]` opens the other file and scrolls to the section. Hold Ctrl or Cmd to open it in a new tab. Web links open in your browser. Relative image paths show the images from the vault.

<img src="https://raw.githubusercontent.com/theluckystrike/asciidoc-files/HEAD/docs/xref.png" alt="The command reference opened from a cross reference, scrolled to the exit codes" width="720">

### Mermaid diagrams

<img src="https://raw.githubusercontent.com/theluckystrike/asciidoc-files/HEAD/docs/mermaid.png" alt="An AsciiDoc release flow with a Mermaid flowchart and a sequence diagram" width="720">

Put `[mermaid]` above a listing block to show a diagram in the preview. `[source,mermaid]`, `[,mermaid]`, `[mermaid,target,svg]` and a `....` literal block also work.

```asciidoc
[mermaid]
----
flowchart LR
A[Edit source] --> B[Run tests]
----
```

The app renders diagrams locally, with no diagram server. The app can ask you to allow diagrams in the vault. If a diagram cannot render, the preview shows a note and keeps its source. HTML export and copy keep the source as code.

### Includes from the vault (Pro)

<img src="https://raw.githubusercontent.com/theluckystrike/asciidoc-files/HEAD/docs/includes.png" alt="Chapters and a tagged part of a shell script come in through include directives" width="720">

With Pro, `include::chapters/install.adoc[]` shows the included file in place. The path is relative to the file that holds the directive, and a path that starts with `/` starts at the vault root. If the file is not next to the source, the plugin also tries the same path from the vault root.

The directive options: `leveloffset`, `lines`, `tag` and `tags` (with `!name`, `*` and `**`), `indent` and `opts=optional`. Attribute references such as `{snippets}/deploy.sh` use the attributes set above the directive. A missing file, a file that includes itself, and a chain deeper than the depth setting each show a clear note instead of breaking the page. Without Pro, each directive shows a short note.

### Outline and links panel (Pro)

<img src="https://raw.githubusercontent.com/theluckystrike/asciidoc-files/HEAD/docs/links-panel.png" alt="The side panel with the outline, the includes, the cross references with one missing target, and the files that link here" width="720">

Run "Open the outline and links panel" to get a side panel for the AsciiDoc tab in focus. It lists the section outline, the includes and their status, the cross references of the document with missing targets in red, and the files that point to this one: xrefs and includes in other AsciiDoc files, and `[[Handbook.adoc]]` links in Markdown notes. The panel reads up to 2,000 AsciiDoc files. Click an entry to go there.

### HTML export and copy (Pro)

<img src="https://raw.githubusercontent.com/theluckystrike/asciidoc-files/HEAD/docs/export.png" alt="The export notice and the new HTML file next to the AsciiDoc source in the file explorer" width="720">

"Export the current file to HTML" writes `Handbook.html` next to `Handbook.adoc`, with the Asciidoctor default stylesheet inside the file. With "Resolve include directives" on, the includes are resolved. If a `Handbook.html` that the plugin did not write is there, the export goes to `Handbook 1.html`. Cross references to other documents point to their `.html` files, so a folder of exports links up. To make a PDF, open the HTML file in a browser and print it. "Copy the current file as HTML" puts the HTML body on the clipboard for a CMS or an email.

Both commands remove scripts and other active content first (see the FAQ). The page loads no fonts from the web.

## Install

Open Settings, Community plugins, Browse. Search for "AsciiDoc Files". Select Install, then Enable.

Copy `main.js`, `manifest.json` and `styles.css` from the latest release into `<vault>/.obsidian/plugins/asciidoc-files/`. Enable the plugin.

Only one plugin can open a file type. Turn off any other AsciiDoc plugin first. If another plugin already has `.adoc`, AsciiDoc Files shows a notice and the settings tab names the extension. The plugin needs Obsidian 1.13.4 or newer. It was tested on desktop with 1.13.4 and the latest version. Mobile is not tested yet.

## Usage

1. Open any `.adoc` or `.asciidoc` file, or run "Create a new .adoc file". The folder menu of the file explorer also has "New .adoc file".
2. Switch modes with the tab header buttons, or with "Switch between source and preview" and "Show source and preview side by side".
3. Run "Copy outline as cross references" from the command palette to copy a nested AsciiDoc bullet list of `<<id,title>>` links for the active document.
4. For Pro, sponsor on GitHub, then open the settings and select "Sign in with GitHub".

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

<img src="https://raw.githubusercontent.com/theluckystrike/asciidoc-files/HEAD/docs/settings.png" alt="Settings with the Pro section, the open mode, the preview delay and the Pro options for includes and exports" width="720">

| Setting | Default | Allowed values |
| --- | --- | --- |
| Open files in | Preview | Preview, Source, or source and preview side by side |
| Preview delay | 300 | 100 to 2000 milliseconds |
| Resolve include directives | On | On or off (Pro) |
| Include depth | 8 | 1 to 8 levels (Pro) |
| Stylesheet in exports | On | On or off (Pro) |

## FAQ

### Do search, backlinks and the graph see my AsciiDoc files?

Only in part, and this is a limit of the app. Core search, the backlinks pane, the outgoing links pane and the graph read Markdown files only. A plugin cannot add other file types to them without private API. The files show in the file explorer and the quick switcher, and a Markdown link such as `[[Handbook.adoc]]` works.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. Choose the [$29 lifetime one-time option on GitHub Sponsors](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) for permanent access, or start with the [$9/mo monthly plan on GitHub Sponsors](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) and cancel anytime.

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro monthly | $9/mo (cancel anytime) | All Pro features in this plugin and every NoteMods plugin |
| NoteMods Pro lifetime | $29 one-time | Permanent access to all Pro features across every NoteMods plugin |

Explore the [NoteMods starter vault](https://notemods.com/starter-vault/), browse [NoteMods tools](https://notemods.com/tools/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=asciidoc-files&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

The preview loads web media that a document names. For `image::https://example.com/a.png[]`, the preview asks that address for the file, with or without Pro, and that host sees the request. A relative path reads a vault file and sends nothing.

Until you select "Sign in with GitHub" in the settings, AsciiDoc Files makes no network requests of its own. Sign in uses the GitHub device flow. AsciiDoc Files sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, AsciiDoc Files sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Report bugs and feature requests in this repository's issue tracker. Include your Obsidian version and a short AsciiDoc sample that fails.

Build from source with these commands.

```
npm ci
npm run build
npm test
```

## License

MIT. The bundled Asciidoctor.js 3.0.4, its Opal runtime and the Asciidoctor default stylesheet are MIT licensed by their authors.

## Community

Questions, bugs or plugin ideas? Talk to me and other Obsidian users in [Zovo Chat](https://t.me/+k2MM-BIc7SQ5OWM0) on Telegram. It has a topic for these plugins. You can also open an issue here.

## 30-second workflow quickstart

1. Click any `.adoc` or `.asciidoc` file in the Obsidian file explorer (or run Create a new .adoc file from the command palette) to open it in the rendered preview.
2. Use the tab header buttons or run Show source and preview side by side to edit highlighted AsciiDoc source next to a live Asciidoctor.js preview.
3. Add `<<anchor>>` or `xref:other.adoc#section[]` links and `[mermaid]` blocks, then click any cross reference to jump straight to the target section.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get lifetime Pro ($29 one-time)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Start monthly Pro ($9/mo, cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs a custom docs workflow or vault integration, [NoteMods Custom](https://notemods.com/custom/) offers a $199 tweak, a $999 sprint, and a $9,999 same-day dedicated build. For ready-made upgrades across every NoteMods plugin, [NoteMods Pro](https://notemods.com/pro/) is $9/mo monthly or $29 lifetime.
