<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# car-wash-system-client

Next.js 16 App Router client. App code lives in `src/app`; the `@/*` import alias maps to `src/*` (see `tsconfig.json`).

## Commands
- `npm run dev`, `npm run build`, `npm run start` (npm; `package-lock.json` is the lockfile).
- `npm run lint` runs bare `eslint` with the ESLint 10 flat config in `eslint.config.mjs`.
- Typecheck with `npx tsc --noEmit` — there is no `typecheck` script.
- No test runner is configured. Don't assume `npm test` exists.

## Stack quirks
- Tailwind CSS v4 through `@tailwindcss/turbopack`: there is **no** `tailwind.config.*` or `postcss.config.*`. The CSS loader is wired in `next.config.ts` under `turbopack.rules`, and `src/app/globals.css` starts with `@import "tailwindcss";` plus an `@theme inline` block. Add theme tokens there, not in a JS config.
- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`. React Compiler handles memoization, so don't add `useMemo` / `useCallback` / `memo` by default. Read the Next docs before changing caching behavior.
- Route props are typed with generated helpers such as `LayoutProps<"/">` and `PageProps<...>`. Types live under `.next/types`; `next-env.d.ts` is generated and must not be edited.
- `.env*` files are gitignored.

## Docs
Local Next.js reference: `node_modules/next/dist/docs/` (start at `index.md` or `llms.txt`).
