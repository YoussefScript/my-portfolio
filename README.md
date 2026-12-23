# Youssef Beshay — Developer Portfolio

A bilingual personal portfolio for Youssef Beshay, focused on frontend development and selected full stack projects. Built with Next.js App Router, React, TypeScript, and custom CSS.

## Features

- Responsive, glass-inspired dark interface.
- English and Arabic content with RTL layout support.
- Floating navigation with active section highlighting and mobile menu.
- Project cards with live demos, repositories, descriptions, and technology lists.
- Technology logos from [Simple Icons](https://simpleicons.org/).
- Contact links for email, WhatsApp, LinkedIn, and GitHub, each with a copy button.
- Full-screen welcome message that fades away after loading.
- Reduced-motion support, scroll progress, and back-to-top control.
- SEO metadata, `robots.txt`, and a sitemap route.

## Requirements

- Node.js and npm.

## Getting started

Install the project dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Serve the production build
npm run lint     # Run ESLint
```

## Project structure

```text
src/
├── app/
│   ├── globals.css          # Site styles and responsive layouts
│   ├── layout.tsx           # Root layout and SEO metadata
│   ├── page.tsx             # Portfolio route
│   ├── robots.ts            # Robots metadata route
│   └── sitemap.ts           # Sitemap metadata route
├── components/portfolio/
│   ├── portfolio-app.tsx    # Navigation, preferences, and page composition
│   ├── profile-sections.tsx # Hero and experience section
│   └── project-sections.tsx # Skills, projects, and contact sections
└── data/
    └── portfolio.ts         # Projects, skills, links, and translations

public/
└── img.jpg                 # Portrait served at its original quality
```

## Updating portfolio content

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update project descriptions, technology lists, live links, contact details, skills, or English and Arabic copy. Add a portrait in `public/` and update the image source in `src/components/portfolio/profile-sections.tsx` if you want to change it.

The portrait uses Next.js Image with optimization disabled so the original local file is served without resizing or format conversion.

## Sitemap configuration

Set `NEXT_PUBLIC_SITE_URL` to the public site URL at build time to populate `sitemap.xml`:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

The production URL is not hardcoded in the source.

## Contact behavior

Contact cards open the corresponding email or profile link. Their copy buttons copy the displayed email, phone number, or profile URL to the clipboard. No email service or API credentials are required.
