# Bhargav Gohel | Portfolio

My personal portfolio site, built with React, Vite and Tailwind CSS.

Live: [bgvdev.github.io](https://bgvdev.github.io)

## Sections

- **Hero:** intro and links to projects and contact
- **Skills:** languages, frameworks and AI tools
- **Experience:** JBK Technologies and Cybercom Creation
- **Projects:** AI Interview Suite, DocChat and TrakSpend
- **Contact:** email, LinkedIn and GitHub

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/   One file per section, with its content inside
  App.jsx       Page layout
  main.jsx      Entry point
public/         Favicons and profile photo
```

To change the content, edit the matching component, for example `src/components/Projects.jsx`.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`.

## License

Personal project, all rights reserved.
