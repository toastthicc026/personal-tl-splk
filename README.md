# Sparklink Stars — Story Translations

A small static fan-translation site for **Sparklink Stars**: Personal Story, Memory / Card Story, Event Story, Mobuddy Calls and Snap ShareStar posts.

No frameworks, no build step — just HTML, CSS and a few data files. It is published with GitHub Pages from this repository's `main` branch.

## Pages

| Path | What it shows |
|---|---|
| `#/` | Home — hero header + clickable index of sections |
| `#/story/personal` | Personal Story — character cards |
| `#/story/personal/<character>` | Table of contents for that character |
| `#/story/personal/<character>/<chapter>` | Chapter page (dialogue bubbles, narration, place ribbon, prev/next) |
| `#/story/memory/...` | Same structure for Memory / Card Story |
| `#/story/event/...` | Same structure for Event Story |
| `#/calls` | Mobuddy Calls — character list |
| `#/calls/<character>` | That character's calls |
| `#/calls/<character>/<call>` | Audio player + transcript |
| `#/sharestar` | Snap ShareStar — Snap cards (with the Snap's owner shown on each card) |
| `#/sharestar/<snap>` | ShareStar post + replies |

## How to edit content

Everything you need to change lives in **`data/`**. Each file has comments explaining every field.

- **`data/site.js`** — site title, tagline, translator credit, disclaimer, and which sections are visible (`visible: true / false`).
- **`data/characters.js`** — every character: name, personal color (used for dialogue bubbles & avatar tiles), optional image, ShareStar handle.
- **`data/stories.js`** — Personal / Memory / Event stories. An entry has `chapters`; a chapter has `lines` of three types:
  - `{ type: "dialogue", who: "noah-slugger", text: "..." }` — speech bubble in that character's color
  - `{ type: "narration", text: "..." }` — grey pointed bar
  - `{ type: "place", text: "..." }` — grey place/setting ribbon
- **`data/calls.js`** — Mobuddy Calls. For each call set `audio` to the audio file path and list its `lines`.
  - Add `t: <seconds>` to lines to have them follow the audio line by line (they highlight as it plays and can be clicked to seek).
  - Without `t`, all lines are shown together in one box.
- **`data/sharestar.js`** — Snaps: `owner` (who the Snap belongs to), Snap `image` / `caption`, the ShareStar `post` text/image and `replies`.

### Hiding things without deleting them

Add `hidden: true` to a character entry, chapter, call, Snap or reply — or set `visible: false` on a section in `data/site.js`.

### Adding images and audio

1. Put files in `assets/images/...` (or `assets/audio/...`).
2. Reference them from the data files with a relative path, e.g.
   - character image: `"assets/images/characters/noah-slugger.png"`
   - Snap image: `"assets/images/snaps/link-ring.png"`
   - ShareStar post image: `"assets/images/sharestar/link-ring-post.png"`
   - call audio: `"assets/audio/linkr-road-lv-2.mp3"`

Leave the field as `""` to keep the built-in pastel placeholder.

## Publishing

Commit or upload the changed files to the `main` branch (directly on GitHub, or push from Git). GitHub Pages rebuilds automatically in about a minute; refresh `https://toastthicc026.github.io/personal-tl-splk/` to see the change.

## Placeholder content

Character names come from the game's master data (the 15 main characters + side characters El, Rutie and Maeka). The main characters' personal colors, units and unit colors are sampled from the official *Sparkrider's Relationship Chart* graphics and set in `data/characters.js` (side characters use placeholder pastels). All chapter text, call audio/transcripts, Snaps, ShareStar posts and replies in `data/` are sample placeholders so you can see every feature working — replace them with the real translations.

Each main character also has `team` / `teamColor` fields in `data/characters.js` — they show as the small unit badge on character cards and table-of-contents headers.
