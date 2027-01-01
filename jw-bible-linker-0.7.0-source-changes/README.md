# JW Bible Linker (Obsidian)

## Updating existing notes

Open the plugin settings and select **Scan vault** under **Update links in all notes**. The scan counts links to update and references to link. Confirm the dialog to apply the changes to Markdown notes. The same action is available from the command palette.

The updater converts supported `jwlibrary:///finder` links to JW.org links, updates supported JW.org finder links where needed, and links recognised plain Bible references and publication citations. It also handles verse continuations after existing JW Bible links. Link text and existing language parameters are preserved. Code blocks and frontmatter are skipped. Unrecognised links are left alone.

New links use the JW.org finder format. The operating system and JW Library determine whether the link opens in the app. Make a backup before updating a large vault.
This is not an official app and is not related to jw.org or any other organisation.
Use at your own risk. 
Type a Bible reference in **any supported language** (Estonian, English, Russian, Finnish, German) and turn it into a link that opens in **JW Library in the language you choose** in the settings.

- `Joh 3:16`, `Apostlite teod 2:1`, `Mt 24:14-15`, `Иоанна 3:16; 5:24` -> clickable links
- Commands: *Link Bible references* (selection or whole note), *Insert Bible reference link…*, *Convert old jwlibrary:// links to web links*, editor right-click menu
- Verse lists: `Joh 1:1,2` (one link for neighbouring verses), `Mt 1:1; 1:5; 3:1` (a link each, book remembered)
- Works in notes and in Canvas text cards (the automatic link-while-typing is a CodeMirror extension)
- Settings: JW Library language, Bible edition code, link text style, recognised languages, custom abbreviations

## Publications
Magazine issues are linked when the code and the numbers are written **together, without a space**:

| Type | Result |
|---|---|
| `w24.01` | The Watchtower (Study Edition), 2024-01 |
| `wp25.09` | The Watchtower (Public Edition), issue 2025-09 |
| `g26.11` | Awake!, issue 2026-11 |
| `mwb24.03`, `km15.02` | Meeting workbook, Our Kingdom Ministry |
| `w08.09.15` | Older issues with a day: study edition of 2008-09-15 |
| `w08.09.01` | 2008-2015, dated the 1st: the public edition (the plugin uses `wp` for you) |

Citation style for the Watchtower (code and year stay together, then a space): `w01 8/15` (English: month/day) or `w01 15/8` (Estonian: day/month). The order is always clear because semi-monthly issues are dated the 1st or the 15th. From 2008 to 2015 the issue of the 1st is the public edition and the plugin uses `wp` for it.

Page and paragraph are not part of the link and stay as plain text next to it: `w25.12 3, lõik 4`, `w01 8/15 31`. The link opens the issue.

`w 24.01`, a bare `w` or `Watchtower` are never turned into links. The number is the issue code used by jw.org (for Awake! and the public Watchtower it is not always the calendar month). Page and paragraph stay plain text: `w24.01 lk 12`.

Link format (default, the same form JW Library itself shares): `https://www.jw.org/finder?pub=nwtsty&bible=BBCCCVVV&prefer=lang&wtlocale=CODE&srcid=jwlshare` (BB book 01-66, CCC chapter, VVV verse; ranges as `start-end`). `pub` is the Bible edition code (setting, empty = left out).

Older versions of this plugin made `jwlibrary:///finder?bible=BBCCCVVV&wtlocale=CODE` links, which no longer open JW Library after its latest update; the plugin now makes only the https link above. The command *Convert old jwlibrary:// links to web links* (also in the right-click menu) rewrites such links in the selection or the whole note; the visible link text and each link's language stay as they were. *Convert old jwlibrary:// links in ALL notes* does it for the whole vault: it scans first, shows how many links in how many notes it found and asks once before changing anything (make a backup first if you are unsure). Only links this plugin made (Bible verses and magazine issues) are converted, other `jwlibrary://` links are left alone.

## Develop
```
npm install
npm run dev     # watch build -> main.js
npm test        # parser tests
```
Copy `main.js`, `manifest.json`, `styles.css` into `<vault>/.obsidian/plugins/jw-bible-linker/`.

## Release
Bump version in `manifest.json`, `package.json`, `versions.json`, then on GitHub: Releases -> Draft a new release -> new tag (same as version) -> Publish. GitHub Actions attaches main.js, manifest.json and styles.css.
