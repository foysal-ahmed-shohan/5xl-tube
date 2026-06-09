# ▶️ 5xL Tube — YouTube-style Video Platform

A YouTube-clone single-page app: home feed, **video watch/playback page**, **channel pages**,
search, and a collapsible sidebar — styled like YouTube's dark theme.

> Demo. Videos use real YouTube IDs so **thumbnails and the embedded player actually work**.
> A few uploaders disable embedding — those show YouTube's "watch on YouTube" notice; the rest play inline.

## Features
- **Header** with logo, working **search**, and action icons
- **Sidebar** (Home / Shorts / Subscriptions / You / channel list) — collapsible + mobile drawer
- **Home feed** — category chips + responsive video grid (thumbnail, duration, channel avatar, title, views • age)
- **Watch page** — embedded player, title, like/share/download, channel row + **Subscribe**, description, **comments** (add your own), and an **up-next** sidebar
- **Channel page** — banner, avatar, subscriber count, tabs, that channel's videos
- Hash routing: `#/`, `#/watch/<id>`, `#/channel/<id>`, `#/search/<query>`

## Stack
Pure **HTML + CSS + vanilla JS** (no build step). YouTube-style dark theme, Roboto font.
Thumbnails via `i.ytimg.com`, playback via the YouTube embed iframe — no API key needed.

## Run locally
```bash
python3 -m http.server 8000   # open http://localhost:8000
```

## Customize
Edit `data.js` — add videos to `VIDEOS` (use any YouTube video `id`), define channels in
`CHANNELS`, and adjust `CATEGORIES` / `COMMENTS`.
