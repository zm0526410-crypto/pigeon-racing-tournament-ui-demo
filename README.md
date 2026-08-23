# Group Sajnada — Pigeon Racing UI Demo

Full-site UI demo inspired by [groupsajnada.com](https://groupsajnada.com/), including a working admin portal. Data is stored in the browser (`localStorage`).

## Live demo

https://zm0526410-crypto.github.io/pigeon-racing-tournament-ui-demo/

Admin login: `admin` / `admin123`

## Run locally

```bash
npm install
npm run dev
```

## Public pages

- `/` — homepage results (default tournament)
- `/result/:slug` — tournament results (all sidebar clubs)
- `/weather` — weather dashboard

## Admin features

- Dashboard stats
- Create / edit / delete tournaments and players
- Enter race-day flying times (totals auto-calculate & re-rank)
- Ban / unban clubs, players, and individual pigeons (ring numbers)
- Bans overview page with quick unban actions
- Manage banners, weather cities, and site settings
- Publish/unpublish tournaments and set homepage tournament
- Reset demo data
