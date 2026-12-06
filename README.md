# Haribabu Chinthakunta — Developer Portfolio

A premium, responsive developer portfolio built with **React + TypeScript + Material UI + Framer Motion**, showcasing the professional profile of Haribabu Chinthakunta, a Java Full Stack Developer.

> All content is derived from verified sources: the GitHub profile (`Haribabu9542`), the attached resume, and the live GitHub API. No work experience, certifications, or statistics are fabricated — proprietary systems are clearly marked, and GitHub data falls back to verified static values when the API is unreachable.

## ✨ Features

- **Premium, minimal design** with dark/light themes and a centralized design system (`src/theme`).
- **Animated hero** with a rotating expertise line and floating gradient orbs.
- **Section-based single-page app**: Hero, About, Skills, Projects, GitHub, Experience, Education, Achievements, Contact.
- **Interactive project filtering** by technology with a detailed project modal.
- **Live GitHub integration** (profile, repos, language distribution) with graceful fallback.
- **Vertical experience timeline**, education/certification cards, and metrics-driven achievements.
- **Validated contact form** (opens the visitor's mail client) with success/error feedback.
- **Fully responsive** (mobile → desktop), keyboard-accessible navigation, SEO + Open Graph metadata, and a custom 404 page.

## 🧱 Tech Stack

React 18 · TypeScript · Material UI (MUI) · MUI Icons · Framer Motion · React Icons · React Router · Vite

## 📁 Structure

```
src/
  components/   reusable UI (Navbar, Footer, ProjectCard, SkillCard, ThemeToggle, …)
  sections/     page sections (Hero, About, Skills, Projects, Github, Experience, …)
  pages/        Home, NotFound
  theme/        design tokens + MUI themes
  data/         centralized, verified content
  hooks/        useActiveSection, useGithub, useScrollToTop
  services/     GitHub API service (live fetch + fallback)
  context/      ThemeModeProvider
  utils/        shared animation variants
```

## 🚀 Getting Started

```bash
npm install
npm run dev        # start the dev server (Vite)
npm run build      # type-check + production build to /dist
npm run preview    # preview the production build
```

## 🌐 Deployment

The app is a static SPA and deploys to **Vercel** or **Netlify** with zero config:

- **Build command:** `npm run build`
- **Output directory:** `dist`

Set the framework preset to *Vite* on Vercel/Netlify and it will detect the settings automatically.

## 📝 Notes

- The "Download Resume" button serves `public/resume.pdf`.
- Social links point to the verified GitHub (`Haribabu9542`) and LinkedIn (`haribabu1998`) profiles.
- Theme preference is persisted to `localStorage` and respects the OS color scheme.
