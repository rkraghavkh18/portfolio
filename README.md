# Raghav Khandelwal's portfolio

My personal site. Built with React, Vite and Tailwind CSS, hosted on GitHub Pages.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## Editing content

All the text lives in [`src/data.js`](src/data.js). Change it there and the page updates.

The resume behind the Resume button is `public/Raghav_Khandelwal_Resume.pdf`. Replace that file to update it.

## Deploying

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.

One-time setup: in the repo, open Settings, then Pages, and set Source to "GitHub Actions".
