# betpawa-my-bets

betPawa My Bets demo PWA, live at https://betpawa.lat.

## Access on a new PC

Clone the repository:

```bash
git clone https://github.com/mrprinceowakapapula-svg/betpawa-my-bets.git
cd betpawa-my-bets
```

The repo is public, but pushing requires GitHub login for
`mrprinceowakapapula-svg` (or a collaborator account).

## Files

- `my-bets.html` — main app (edit this)
- `index.html` — mirror of `my-bets.html` (keep identical)
- `sw.js` — service worker cache version
- `vercel.json` — Vercel config (not currently the live source)
- `manifest.webmanifest`, icons, images — PWA assets

## Editing tickets

Ticket data lives in `my-bets.html` inside `CONFIG.bets`. Add new tickets at
the top of the list and provide `selections` for full control.

After editing:

1. Copy `my-bets.html` to `index.html` so both stay identical.
2. Bump the version in `sw.js` (`betpawa-bets-vNNN`) and in the
   `navigator.serviceWorker.register("/sw.js?v=NNN", ...)` call.
3. Commit and push to `main`.

```bash
cp my-bets.html index.html
git add my-bets.html index.html sw.js
git commit -m "Describe change (vNNN)"
git push origin main
```

## Deployment

Pushes to `main` deploy automatically via **GitHub Pages** (root path `/`)
with custom domain `betpawa.lat` (see `CNAME`). Cloudflare sits in front of
GitHub Pages. `betpawa-my-bets.vercel.app` is an older separate deployment,
not the live site.
