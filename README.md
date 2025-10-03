# Noah + Dani Wedding Site (Git-based CMS + Auto-deploy)

This repo contains a static Next.js site for your wedding with a visual editor at `/admin`.
Edits are committed to Git and your host (Netlify) auto-deploys on push.

## Local dev
```
npm install
npm run dev
```

## Build
```
npm run build   # outputs to ./out
```

## Deploy (Netlify from GitHub)
1) Push this repo to GitHub.
2) On Netlify: **Add new site → Import from Git** → select repo.
   - Build command: `npm run build`
   - Publish directory: `out`
3) After first deploy, enable **Identity** → Invite yourself → Enable **Git Gateway**.
4) Visit `https://<yoursite>/admin` to edit content/images. Publishing creates a commit → auto-deploy.
