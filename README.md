# Franklin Nkwocha — Portfolio

A one-page portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons. No backend, database or environment variables. It deploys to Vercel as a fully static site.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run lint       # ESLint
npm run build      # production build
npm start          # serve the production build
```

## Edit the content

All text lives in **`src/data/portfolio.ts`**. The components only read from it.

| What | Where in `portfolio.ts` |
| --- | --- |
| Your custom domain (used for SEO, sitemap, Open Graph) | `CUSTOM_DOMAIN` (empty = the Vercel address) |
| Name, email, LinkedIn, GitHub | `profile` |
| Headline, description and resume per view | `roles` |
| Impact numbers | `impact` |
| Projects (summary, highlights, stack, GitHub link) | `projects` |
| Project order for each view | `projectOrder` |
| Skills and their order for each view | `skillGroups`, `skillGroupOrder` |
| Experience, education, certifications | `experience`, `education`, `certifications` |
| The interactive diagram in the hero | `heroFlows` |

A skill becomes clickable (and filters the Work section) automatically when it appears in some project's `stack`. Spell it the same way in both places.

## Add your resumes

Put the two PDFs in `public/resumes/` with these exact names:

- `public/resumes/Franklin_Nkwocha_Software_Engineer_Resume.pdf`
- `public/resumes/Franklin_Nkwocha_AI_Engineer_Resume.pdf`

Until they are there, the resume links return a 404.

## Software and AI views

The page has two views that change the headline, description, hero diagram, project order, skill order and the resume the hero button downloads.

- `https://your-domain/?view=software` opens the Software Engineer view (the default).
- `https://your-domain/?view=ai` opens the AI Engineer view.

Send the matching link with each application. A `?view=` in the URL always wins. Without one, the site remembers the visitor's last choice in localStorage.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. The defaults (framework: Next.js, `npm run build`) are correct and no environment variables are needed.
3. After adding a custom domain in Vercel, set `CUSTOM_DOMAIN` in `src/data/portfolio.ts` to it and redeploy. Until then the site uses its Vercel address automatically.

Or from the command line: `npx vercel` (preview) and `npx vercel --prod`.

## 3D

The site doesn't use Three.js and needs no extra dependencies. The hero uses an interactive diagram of real systems from the project list instead (built with HTML, CSS and Framer Motion). It says more about the work than a generic 3D scene would, and keeps the page light on mobile.

## Structure

```
src/
  app/                 layout, page, metadata, OG image, icon, robots, sitemap
  components/
    Nav.tsx            sticky nav, scroll-spy, mobile menu, scroll progress
    PortfolioProvider  shared state: view, skill filter, open project
    sections/          Hero, Impact, Work, Skills, Experience, Contact
    ui/                Button, ProjectModal, Reveal, TimelineRail, CopyEmail, icons
  data/portfolio.ts    all content
  lib/                 view (URL + localStorage) store, class helper
public/resumes/        your PDFs
```
