# Raghav Khandelwal's portfolio

My personal site. Built with React, Vite and Tailwind CSS, hosted on GitHub Pages:
https://rkraghavkh18.github.io/portfolio/

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/, with the page pre-rendered to HTML
npm test         # checks the build: metadata, assets, in-page links, contrast, no long dashes
npm run preview  # serve the production build locally
```

## Editing content

All the text lives in [`src/data.js`](src/data.js). Change it there and the page updates.

- The resume behind the Resume button is `public/Raghav_Khandelwal_Resume.pdf`. Replace that file to update it.
- The link-preview image (`public/og.png`) and phone icon (`public/apple-touch-icon.png`) are made from
  `scripts/og.html`. If the name, title or headline numbers change, regenerate them with the commands
  at the top of that file.

## How the build works

1. `vite build` bundles the site into `dist/`.
2. `vite build --ssr` plus `scripts/prerender.mjs` render the page to HTML and put it into
   `dist/index.html`, so the content is there before JavaScript loads.
3. `scripts/check.mjs` (`npm test`) verifies the result.

## Deploying

Every push to `main` builds, checks and publishes the site through `.github/workflows/deploy.yml`.

One-time setup: in the repo, open Settings, then Pages, and set Source to "GitHub Actions".
