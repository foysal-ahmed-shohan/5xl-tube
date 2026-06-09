# 5xL Tube — project CLAUDE.md

> GLOBAL rules live in `workspace/CLAUDE.md`. This file holds THIS project's specifics.

## What it is
A YouTube-style video platform (clone) named **5xL Tube**: home feed, video watch/playback page,
channel pages, search, collapsible sidebar. Demo content using real YouTube video IDs.

## Stack
Static SPA — pure **HTML + CSS + vanilla JS**, hash-based routing, no build step.
Deploys as a Render static site. Thumbnails: i.ytimg.com. Playback: youtube.com/embed iframe.

## Structure
- `index.html` — app shell: header (logo, search, actions), sidebar, `#view` container
- `styles.css` — YouTube dark theme (header/side/grid/watch/channel), responsive + mobile drawer
- `app.js` — hash router + renderers: home (chips+grid), watch (player/info/comments/up-next), channel, search; sidebar toggle
- `data.js` — `window.VIDEOS / CHANNELS / CATEGORIES / COMMENTS`
- `render.yaml` — static site + SPA rewrite + must-revalidate headers

## Routes
`#/` home · `#/watch/<ytid>` watch · `#/channel/<id>` channel · `#/search/<q>` results

## How to run
```bash
cd workspace/5xl-tube
python3 -m http.server 8000
```

## Decisions & notes
- **Real playback** via YouTube embed iframe; thumbnails via i.ytimg.com (both verified reachable, no API key).
  Some videos may have embedding disabled by their uploader — expected, not a bug.
- **Data on `window.*`**; avatars generated locally (gradient + initial) — no external avatar dependency.
- **No overlay pitfall**; mobile sidebar is a transform drawer + scrim toggled by class.
- Versioned assets (`?v=1`) + must-revalidate headers to avoid Render CDN cache lag.
- SPA rewrite (`/* -> /index.html`) so deep links/hash routes work.

## Status
deployed — live URL recorded in `workspace/PROJECTS.md`.
