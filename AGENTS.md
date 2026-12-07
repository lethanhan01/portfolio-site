# AGENTS.md

Retro Windows desktop portfolio (`portfolio-inner-site`), embedded inside an iframe of an outer 3D portfolio site and deployed to Vercel.

## Mandatory Skill Activation

Before editing source files or running deployment tasks, read and apply every matching skill below. When a change matches multiple rows, apply all matching skills.

| Change Scope / Trigger | Required Skill | Notes |
| --- | --- | --- |
| Editing React components, hooks, state, effects, or asset loading (`src/**/*.tsx`, `src/hooks/**`) | [`.agents/skills/vercel-react-best-practices/SKILL.md`](.agents/skills/vercel-react-best-practices/SKILL.md) | Skip Next.js / SSR-only rules (this is a client-side Vite SPA). |
| Creating or refactoring reusable UI primitives, window/OS components, or component props/context (`src/components/os/**`, `src/components/general/**`) | [`.agents/skills/vercel-composition-patterns/SKILL.md`](.agents/skills/vercel-composition-patterns/SKILL.md) | React 19 APIs are supported. |
| Changing layout, styles, typography, navigation, forms, focus/keyboard UX, or accessibility (`src/App.css`, `src/index.css`, `src/components/showcase/**`) | [`.agents/skills/web-design-guidelines/SKILL.md`](.agents/skills/web-design-guidelines/SKILL.md) | Keep guidelines aligned with the retro Windows OS aesthetic. |
| Deploying, creating previews, or editing `vercel.json` / build routing | [`.agents/skills/deploy-to-vercel/SKILL.md`](.agents/skills/deploy-to-vercel/SKILL.md) | Output directory is `dist`. |

## Verification Gate

Before completing any code change:

1. Run `pnpm typecheck` and `pnpm build`; both must exit cleanly with zero errors.
2. Briefly state which project skill(s) were applied in your final summary.

## Package Manager & Stack

- **Runtime**: Vite 6 + React 19 + TypeScript 5 (`strict: true`) + Framer Motion 12 + React Router 7.
- **Package manager**: Use `pnpm` (`pnpm dev`, `pnpm typecheck`, `pnpm build` -> `dist/`), matching `vercel.json`. Keep `pnpm-lock.yaml` and `pnpm-workspace.yaml` (`allowBuilds.esbuild: true`) up to date.
- **DOS runtime**: Keep `js-dos` on v7 (`public/js-dos/` and `.jsdos` bundles depend on the v7 API and global `emulators.pathPrefix`).

## Architecture & Conventions

- **Styling**: Preserve the retro Windows OS aesthetic using inline `StyleSheetCSS` objects, `src/constants/colors.ts`, and `src/App.css`. Style new components with existing patterns rather than adding Tailwind or external UI libraries.
- **Global types**: Ambient interfaces (`StyleSheetCSS`, `WindowAppProps`, `DesktopWindows`) live in `src/constants/Types.d.ts` and are available without imports.
- **Desktop apps**: Register every top-level desktop window app in `APPLICATIONS` inside [`src/components/os/Desktop.tsx`](src/components/os/Desktop.tsx) and wrap its UI in `Window` (`src/components/os/Window.tsx`) accepting `WindowAppProps`.
- **Portfolio pages**: Inner portfolio routes live inside `BrowserRouter` in [`src/components/applications/ShowcaseExplorer.tsx`](src/components/applications/ShowcaseExplorer.tsx) (`src/components/showcase/`).
- **Formatting**: Follow `.prettierrc` (4-space indent, single quotes, semicolons).

## Iframe Embedding Constraints

This app renders inside an `<iframe>` of an outer 3D site:

- Preserve the `window.parent.postMessage` mouse/keyboard bridge, `<base target="_parent">`, and `js-dos` script tags in [`index.html`](index.html).
- Keep desktop and window bounds responsive to the iframe viewport (`useInitialWindowSize` and relative container sizing) without assuming a full browser screen.
- Keep DOS apps (`src/components/dos/DosPlayer.tsx`) and window drag/resize handlers self-contained inside the iframe document without mutating `window.top`.
- Keep SPA navigation working under `vercel.json` catch-all rewrites to `/index.html`.
