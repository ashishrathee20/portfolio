# Ashish Rathee: Portfolio

Personal portfolio site. React 19, Vite and Tailwind CSS 4, with no UI framework and no animation library.

- Dark and light themes (saved per visitor, no flash on load)
- Scroll-reveal sections that respect `prefers-reduced-motion`
- Responsive down to phone width, keyboard accessible (skip link, focus rings, labelled icon buttons)
- All content in [`src/data.js`](src/data.js); edit that file to update the site

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

## Deploy

Import the repo on [Vercel](https://vercel.com) (framework preset: Vite) and click Deploy. No environment variables are needed.

## Updating content

| What | Where |
|---|---|
| Name, headline, links, intro | `profile` in `src/data.js` |
| About text and stats | `about`, `stats` |
| Jobs, projects, skills, education | `experience`, `projects`, `skills`, `education` |
| Resume PDF | replace `public/Ashish_Rathee_Resume.pdf` |
| Images and logos | `public/projects/`, `public/logos/` |
