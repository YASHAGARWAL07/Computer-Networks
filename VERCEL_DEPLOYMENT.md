# Vercel deployment

This folder is the repository root. The `app`, `components`, `content`,
`package.json`, and `vercel.json` paths must appear directly at the top level of
the GitHub repository.

Use these Vercel project settings:

- Framework Preset: Next.js
- Root Directory: `./`
- Build Command: `npm run build`
- Output Directory: leave the framework default
- Install Command: `npm install`
- Node.js: 22.x or newer

Do not select `Desktop/Computer-Networks-Notes` as the Root Directory after the
clean project has replaced the old repository. A push to `main` will trigger a
new deployment automatically when the GitHub repository is connected to
Vercel.
