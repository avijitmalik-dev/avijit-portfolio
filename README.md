# Avijit Malik — Portfolio

Personal portfolio built with **Next.js 15 (App Router)**, **TypeScript** and **Tailwind CSS v4**.

## Run locally

```bash
npm install
npm run dev       # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Edit content

All text, links, skills, jobs and projects live in **`data/portfolio.ts`**. Change that file and the site updates; there's no need to touch the components.

- **Resume button:** put your resume PDF at `public/resume.pdf`.
- **Project links:** fill in `live` and `repo` for each project to show the link icons.

## Structure

```
app/
  layout.tsx        # fonts, SEO metadata
  page.tsx          # assembles the sections
  globals.css       # Tailwind + theme colors + animations
components/          # Navbar, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
data/portfolio.ts   # all content
public/             # resume.pdf, images
```

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No configuration needed.
