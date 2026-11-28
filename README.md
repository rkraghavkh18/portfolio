# Raghav Khandelwal — Portfolio

Personal portfolio site. React + Vite + Tailwind CSS v4, deployed to GitHub Pages.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Editing content

All site content lives in [`src/data.js`](src/data.js) — profile, metrics, experience,
case studies, skills, achievements and education. Edit that one file and every section updates; no component
changes needed to add a job or a project.

The downloadable resume is `public/Raghav_Khandelwal_Resume.pdf`. Replace that file to update it.

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

One-time setup:

1. Create a public GitHub repo and push this project to it.
2. In the repo: **Settings → Pages → Build and deployment → Source = GitHub Actions**.
3. Push to `main`. The site goes live at `https://<username>.github.io/<repo>/`.

`vite.config.js` uses a relative `base`, so the build works under any repo name.

## Structure

```
src/
  data.js                 all site content
  App.jsx                 section order
  index.css               theme tokens + Tailwind
  components/
    Nav.jsx               sticky nav, scroll-spy, mobile menu
    Hero.jsx              intro, links, metric strip
    About.jsx             summary + focus areas
    Experience.jsx        timeline
    Projects.jsx          case studies with pipeline diagrams
    Skills.jsx            grouped skill chips
    Achievements.jsx      awards + education
    Contact.jsx           contact links
    primitives.jsx        Section / Card / Tag / Reveal
    Icons.jsx             inline SVG icons
```
