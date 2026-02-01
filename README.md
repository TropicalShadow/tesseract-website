# TropicalShadow Portfolio (Tesseract)

A modern single-page portfolio site for **TropicalShadow** — showcasing services (Websites, Crypto Bots, Discord Bots, Minecraft Network, BridgeSplash), selected work, and contact.

Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4. Includes dark/light theme toggle and responsive layout.

## Features

- **Next.js 16** — App Router, React Server Components
- **React 19** — Latest React with React Compiler
- **TypeScript** — Type-safe codebase
- **Tailwind CSS v4** — Utility-first styling with PostCSS
- **Dark / light theme** — Toggle with persistence (localStorage) and system preference fallback
- **Single-page layout** — Header, Hero, Services, Portfolio, About, Contact, Footer
- **Path mapping** — `@/` alias for `src/`
- **Oxlint & Oxfmt** — Linting and formatting
- **Husky & Commitlint** — Git hooks and conventional commits
- **T3 Env** — Type-safe environment variables

## Quick Start

### Prerequisites

- Node.js 18+ (or use [Bun](https://bun.sh))
- npm, pnpm, or bun

### Development

```bash
# Install dependencies (use npm, pnpm, or bun)
bun install
# or: npm install  /  pnpm install

# Start dev server
bun run dev
# or: npm run dev  /  pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build & Run

```bash
bun run build    # Production build
bun run start    # Run production server
```

## Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── globals.css      # Tailwind + theme CSS
│   ├── layout.tsx       # Root layout, metadata, ThemeProvider
│   └── page.tsx        # Home page (composes sections)
├── components/          # Section and UI components
│   ├── Header.tsx      # Sticky nav + theme toggle
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── Portfolio.tsx   # Selected work cards
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── ThemeToggle.tsx # Dark/light switch
└── lib/
    ├── theme.tsx       # Theme context & provider
    └── env/            # T3 Env (client/server)
public/
├── tropicalshadow.webp # About section photo
└── ...
```

## Scripts

| Script           | Description                          |
|------------------|--------------------------------------|
| `dev`            | Start dev server (Turbopack)         |
| `build`          | Production build                     |
| `start`          | Run production server                |
| `type-check`     | TypeScript type check                |
| `lint`           | Run Oxlint                           |
| `lint:fix`       | Oxlint with auto-fix                 |
| `format`         | Run Oxfmt (format)                   |
| `format:check`   | Check formatting                     |
| `build:analyze`  | Build and analyze bundle             |

## Theming

Theme is stored in `localStorage` under the key `theme` (`"light"` or `"dark"`). If unset, the site follows `prefers-color-scheme`. The toggle lives in the header; the initial theme is applied via an inline script before React hydrates to avoid a flash.

## Customization

- **Content** — Edit copy in `src/components/` (Hero, Services, Portfolio, About, Contact).
- **Portfolio images** — Update `image` URLs in `src/components/Portfolio.tsx`, or add images under `public/portfolio/` and reference them as `/portfolio/your-image.webp`.
- **About photo** — Replace `public/tropicalshadow.webp` or point the About component to another path.
- **Contact email** — Change the mailto link in `src/components/Contact.tsx`.
- **Remote images** — Add allowed hosts in `next.config.ts` under `images.remotePatterns` if you use external image URLs.

## Environment Variables

Optional. Use [T3 Env](https://env.t3.gg/) — add `.env.local` and extend the schema in `src/lib/env/client.ts` or `src/lib/env/server.ts` if needed.

## License

MIT — see [LICENSE.md](LICENSE.md).
