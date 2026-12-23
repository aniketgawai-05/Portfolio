# Aniket Gawai — Personal Portfolio

Modern, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Features balanced scroll animations, dark/light theme switching, filterable projects and certifications with document previews, and a direct Gmail contact form.

## Features
- **Hero & Navbar:** Sticky glassmorphic navigation with scroll progress bar, rotating role titles, ambient backdrop, and Dark/Light mode toggle.
- **About & Education:** Animated count-up stats and VIT Bhopal CSE details.
- **Experience & Leadership:** Scroll-linked vertical timeline covering internships and leadership roles (ServiceNow, InternSpark, Android Club, Marathi Club, Aniket Sainik School).
- **Projects:** Filterable GitHub repositories with subtle mouse-tracking hover spotlight glow.
- **Certifications & Achievements:** 20 verified credentials & awards with exact scores/badges and an in-page PDF/image preview modal.
- **Contact:** One-click copy for email & phone, plus a pre-filled Gmail compose contact form with mailto fallback.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating Content
All profile data, projects, experience, and certifications live in `src/data/portfolio.js`.
When ready, fill in your exact **LinkedIn** and **LeetCode** URLs under `profile.socials` (marked with `TODO`).

## Free Deployment Options
- **Vercel:** Push this folder to `github.com/aniketgawai-05/Portfolio`, import on vercel.com, and deploy with default Vite settings (`npm run build`, output `dist`).
- **Netlify:** Connect the GitHub repo on app.netlify.com with build command `npm run build` and publish directory `dist`.
