# The Episode

Rebuild of [the-episode.ro](https://www.the-episode.ro/) as a premium, conversion-focused accommodation website.

The project uses Next.js, TypeScript, Tailwind CSS, and shadcn/ui. Product, content, migration, SEO, analytics, and integration decisions are recorded in [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md).

## Requirements

- Node.js 22.13 or later in the 22.x series (22.24.0 is pinned in `.nvmrc`)
- npm

## Local development

In PowerShell with NVM for Windows, run these commands from the project root.

```powershell
nvm install 22.24.0
nvm use 22.24.0
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) or the URL printed by Next.js. For later runs, use `npm run dev` with the same Node version active.

## Validation

```bash
npm run build
npm run lint
```

Run `npm start` after a successful build to preview production locally.

## Vercel

Use the repository root, the Next.js framework preset, and Node.js 22.x. Keep the default build command and output directory.
