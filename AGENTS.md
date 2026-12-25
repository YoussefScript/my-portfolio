# Repository Guidelines

## Project Structure & Module Organization

This is a Next.js App Router portfolio. Routes, metadata, and global styles live in `src/app/`; reusable portfolio sections and page composition are in `src/components/portfolio/`; project, skills, contact, and bilingual copy are maintained in `src/data/portfolio.ts`. Static files belong in `public/`, with project screenshots under `public/projects-images/<project-name>/`. Keep asset and folder names lowercase and use hyphens instead of spaces. No test suite is currently configured.

## Build, Test, and Development Commands

- `npm install` installs the locked dependencies.
- `npm run dev` starts the local development server.
- `npm run lint` runs ESLint across the project.
- `npm run build` creates a production build; use it to check production compilation.
- `npm run start` serves a previously built production app.

## Coding Style & Naming Conventions

Use TypeScript and React with the existing four-space indentation. Keep components in `.tsx` files with descriptive PascalCase component names; use kebab-case for asset folders and lowercase, descriptive filenames. Reuse the existing CSS conventions in `src/app/globals.css`. Keep English and Arabic content in sync through matching keys in `src/data/portfolio.ts`, and preserve RTL behavior when changing shared layouts. Before changing Next.js APIs or conventions, read the relevant guide in `node_modules/next/dist/docs/` because this project’s installed Next.js version may differ from familiar releases.

## Testing Guidelines

There is no dedicated test framework or test script yet. Run `npm run lint` for code changes and `npm run build` when changing routes, rendering, or application configuration. For UI work, manually review the affected section in both English and Arabic, including a narrow viewport when layout changes are involved.

## Commit & Pull Request Guidelines

Recent commits commonly use Conventional Commit prefixes such as `feat:`; prefer `feat:`, `fix:`, or `docs:` followed by a concise imperative summary (for example, `fix: correct project image paths`). Pull requests should explain the user-visible change, list relevant validation commands, and include screenshots for visual updates. Mention any new configuration or environment variables.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
