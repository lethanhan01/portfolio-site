# AGENTS.md

Retro Windows desktop portfolio (`portfolio-inner-site`), embedded inside an iframe of an outer 3D portfolio site and deployed to Vercel.

## Package Manager & Build

- Use `pnpm` for installing packages and running scripts (`pnpm start`, `pnpm build`, `pnpm test`), matching `vercel.json` (`pnpm build` -> `build/`). Keep `pnpm-lock.yaml` as the single updated lockfile and leave `package-lock.json` untouched.
- Verify production builds with `pnpm build` after UI or TypeScript changes; CRA treats TypeScript and ESLint errors as build failures in CI.

## Architecture & Conventions

- **Runtime baseline**: Currently React 17 + Create React App (`react-scripts` 5) + TypeScript 4.6 (`strict: true`). Apply React 19 / Next.js patterns from installed skills only if explicitly migrating the runtime.
- **Styling**: Preserve the retro Windows OS aesthetic using inline `StyleSheetCSS` objects, `src/constants/colors.ts`, and `src/App.css`. Style new components with existing patterns rather than adding Tailwind or external UI component libraries.
- **Global types**: Ambient interfaces (`StyleSheetCSS`, `WindowAppProps`, `DesktopWindows`) live in `src/constants/Types.d.ts` and are available without imports.
- **Desktop apps**: Register every top-level desktop window app in `APPLICATIONS` inside [`src/components/os/Desktop.tsx`](src/components/os/Desktop.tsx) and wrap its UI in `Window` (`src/components/os/Window.tsx`) accepting `WindowAppProps`.
- **Portfolio pages**: Inner portfolio routes live inside `BrowserRouter` in [`src/components/applications/ShowcaseExplorer.tsx`](src/components/applications/ShowcaseExplorer.tsx) (`src/components/showcase/`).
- **Formatting**: Follow `.prettierrc` (4-space indent, single quotes, semicolons).

## Iframe Embedding Constraints

This app renders inside an `<iframe>` of an outer 3D site:

- Keep desktop and window bounds responsive to the iframe viewport (`useInitialWindowSize` and relative container sizing) without assuming a full browser screen.
- Avoid mutating `window.top` or assuming exclusive keyboard/focus ownership; DOS apps (`src/components/dos/DosPlayer.tsx`) and window drag/resize handlers must remain self-contained inside the iframe document.
- Keep SPA navigation working under `vercel.json` catch-all rewrites to `/index.html`.

## Project Skills

Read the matching skill before acting on its trigger:

- **React performance & refactoring** (re-renders, bundle size, effects, data/asset loading): [`.agents/skills/vercel-react-best-practices/SKILL.md`](.agents/skills/vercel-react-best-practices/SKILL.md) — skip Next.js and React 19-only rules.
- **Component API design** (compound components, prop proliferation, shared context): [`.agents/skills/vercel-composition-patterns/SKILL.md`](.agents/skills/vercel-composition-patterns/SKILL.md) — skip React 19-only APIs (`use()`, ref-as-prop).
- **UI/UX & accessibility audit** (layout review, focus, contrast, interface polish): [`.agents/skills/web-design-guidelines/SKILL.md`](.agents/skills/web-design-guidelines/SKILL.md).
- **Vercel deployment** (deploying previews or production): [`.agents/skills/deploy-to-vercel/SKILL.md`](.agents/skills/deploy-to-vercel/SKILL.md).
