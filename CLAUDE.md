# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Next.js 16 App Router starter (React 19, TypeScript strict) with a shadcn `base-nova` component library built on Base UI primitives. Package manager is Bun (`bun@1.4.5`, `bun.lock`).

## Next.js 16 is newer than your training data

Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code. Changes that matter in this repo:

- Turbopack is the default bundler (configured in `next.config.ts`).
- Route `params` / `searchParams` are Promises — `await` them.
- `middleware.ts` is renamed `proxy.ts` (and runs on Node.js only).
- `next lint` is removed.
- `next/image` defaults changed (qualities, sizes, TTL).

Full guide: `node_modules/next/dist/docs/app/guides/upgrading/version-16.md`.

`next dev` generates and maintains a managed block in `AGENTS.md` (rules + upgrade reminders) and re-creates it if deleted. Leave that block in place rather than removing it from diffs; committing `AGENTS.md` with your work keeps the tree clean.

## Commands

Run from the repo root with Bun:

- `bun dev` — dev server (`next dev`, Turbopack) at http://localhost:3000
- `bun run build` — production build
- `bun run start` — serve the production build
- `bunx tsc --noEmit` — typecheck (no script defined)
- `bun run db:generate` — generate SQL migration from the Drizzle schema into `drizzle/`
- `bun run db:migrate` — apply migrations (`drizzle.config.ts` loads `.env.local` itself)
- `bun run db:seed` — upsert the `me@vexl.dev` Superadmin account (`src/db/seed/user-seed.ts`)
- `bunx shadcn add <component>` — add or update a shadcn component using `components.json`
- `bunx shadcn docs <component>` — fetch docs/usage for a registry component
- `bunx shadcn info` — print resolved shadcn project configuration

There is no lint script/config and no test framework installed. Typecheck and `bun run build` are the verification steps.

## Auth, database and environment

Env keys live in `.env.local` (gitignored); `.env.example` is the committed template: `DATABASE_URL`, `AUTH_SECRET` (32+ chars), `GOOGLE_CLIENT_ID`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID`. Google One Tap needs the client's Authorized JavaScript origin to include `http://localhost:3000`; until the client ID is filled in, the login page renders a clearly labelled disabled Google button instead of a dead control.

- **DB**: `src/db/index.ts` exports `db` from `drizzle-orm/postgres` (drizzle 1.0 RC ships its own postgres.js client, no `postgres` package needed). Schema lives in `src/db/schemas/users.ts` and `src/db/schemas/session.ts`, enum in `src/db/enum/users.ts`. `next.config.ts` lists `drizzle-orm` in `serverExternalPackages`.
- **Session**: every login/register inserts a `sessions` row (`src/db/schemas/session.ts`: `user_id` FK, `token`, `token_version`, `token_type`, `device_info` jsonb from Next's `userAgent()`, `created`, `revoked`) and stores an HS256 JWT via `jose` in the httpOnly cookie `__vexl_credential`. The JWT payload is `{ id: session_id, token_version: 1, token_type: "Bearer", device_info }`, 1 day. Helpers in `src/hooks/global/`: `jose-helper.ts` (sign/verify + cookie constants), `use-session.ts` (`startSession`, device info), `use-me.ts` (`resolveSession`: joins the row, requires `token_version === 1` and not revoked, and on failure sets `token_version = 0` + `revoked = now()`), `hash-helper.ts` (Argon2id via the `argon2` package, works on Bun and Node), `use-cred.ts`, `use-google.ts`, `use-logout.ts` (deletes the row). The `use-*` names are server functions from the original spec, not React hooks.
- **`/api/auth/me` is header-only**: it reads `Authorization: Bearer <token>` and returns 401 if the header is missing, even when the cookie is present; on an invalid token it also clears the cookie. Page and proxy still read the cookie.
- **Logout**: revokes/deletes the session row and clears the cookie, so a copied JWT stops working immediately rather than surviving until `exp`.
- **Routes**: handlers live in `src/app/api/auth/{cred,google,register,logout,me}/route.ts` and stay thin. Anything placed under a folder starting with `_` (for example `api/_service/...`) is **not routed** by the App Router.
- **Login vs register**: `/api/auth/cred` only signs in existing accounts (unknown email returns 404 `account_not_found`); new accounts come from `/api/auth/register` (email + password, or a Google credential) or the seeded user. Registration enforces an 8+ character password. The first row in `users` becomes `Superadmin`, guarded by a Postgres advisory lock inside `insertUserWithRole` (`src/hooks/global/use-user-store.ts`). Google tokens are verified against Google JWKS with the client ID as audience, and a matched row gets `google_bind = true`.
- **Shared auth UI**: `src/modules/auth/_shared/` holds the banner, layout shell, form controls, Google button, language select, and the parallax hook used by both `modules/auth/login` and `modules/auth/register`, so the two pages stay one visual system.
- **i18n**: `src/i18n/` has `id.ts` (the key source), `en.ts`, `jp.ts`, `fr.ts`, and a neutral `config.ts` (dictionaries, `translate`, `localeFor`, `htmlLangFor`). `index.tsx` is a `"use client"` store (`useI18n`, `setLang`) persisted in `localStorage` and the `vexl.lang` cookie; the default is **English**, and `index.tsx` must not be imported by server files (import `config.ts` or `server.ts` instead, or the client boundary turns values into proxies). `server.ts` reads the cookie for `generateMetadata`; API errors carry a message key (`AuthError.key`) so `localizedError` answers in the caller's language. Validation errors and API notices are stored as `{ key, vars }` so a live language switch re-renders them. Nothing is translated with `@cloudflare/kumo`; that provider was example-only.
- **Proxy**: `src/proxy.ts` gates `/dash/*` on JWT signature + expiry only (`NextResponse.redirect` to `/login?next=...`). Session-row validity is enforced in the page through `resolveSession`.
- **Time**: `created`/`updated` are `timestamptz` (stored UTC) and formatted for `Asia/Jakarta` when displayed.

## Architecture

### App shell (`src/app/`)

- `layout.tsx` — root layout. Loads Open Sans, Source Serif 4, Source Code Pro via `next/font/google` as `--font-sans` / `--font-serif` / `--font-mono`; sets `<html lang="id" suppressHydrationWarning>`; wraps the app in `ThemeProvider` and `TooltipProvider`.
- `provider.tsx` — `"use client"` wrapper around `next-themes`. The layout sets `attribute="class"` (required by the CSS dark variant) and `defaultTheme="dark"`.
- `page.tsx` — default create-next-app landing page; replace when building real routes.
- `globals.css` — the entire design system (below).

### Styling

Tailwind CSS v4 with no `tailwind.config`. `next.config.ts` registers `@tailwindcss/turbopack` as a `turbopack.rules` loader for `*.css`; that loader is what compiles Tailwind v4 here. `globals.css`:

- imports `tailwindcss`, `tw-animate-css`, and `shadcn/tailwind.css` (registers custom variants the components rely on: `data-open`, `data-closed`, `data-checked`, `data-selected`, etc.);
- defines oklch design tokens in `:root` and `.dark`, mapped to tailwind color/font/radius/shadow utilities through `@theme inline`;
- uses class-based dark mode: `@custom-variant dark (&:is(.dark *))`, driven by next-themes.

All semantic colors (`bg-primary`, `text-muted-foreground`, `border-border`, `--sidebar-*`, `--chart-*`) come from these tokens. Change tokens, not component classes.

Font gotcha: `@theme inline` hard-codes `--font-sans: Inter, ...`, `--font-mono: 'Fira Code', ...`, `--font-serif: Georgia, ...` (and `:root` repeats them). Because of `inline`, the compiled utilities use those literal stacks, so `font-sans` renders Inter and `font-mono` renders Fira Code even though `layout.tsx` loads Open Sans / Source Code Pro as CSS variables. To actually use the `next/font` families, point `@theme inline` at `var(--font-sans)` etc. instead of literal stacks.

### UI components (`src/components/ui/`)

shadcn-generated components, style `base-nova` (`components.json`: baseColor neutral, `rsc: true`, `tsx: true`, lucide icons, `@` alias). They sit on **Base UI** (`@base-ui/react/*`), not Radix — expect:

- `render` prop / `useRender` + `mergeProps` for polymorphism (e.g. `Badge`, `Breadcrumb`, `ButtonPrimitive`), not `asChild`;
- state exposed as Base UI `data-*` attributes (`data-open`, `data-[side=top]`, `data-checked`) and `data-slot="..."` hooks styled via `in-data-[slot=...]`, `**:data-[slot=...]`;
- `cn` imported from the `cn` package (`@base-ui`-agnostic compiled clsx + tailwind-merge replacement). `src/lib/utils.ts` re-exports `cn` but nothing imports it — import from `"cn"` directly;
- `class-variance-authority` variants exported alongside components (`buttonVariants`, `badgeVariants`, ...).

`message-scroller.tsx` and `questionnaire.tsx` wrap `@shadcn/react` primitives. Library-backed components: Recharts (`chart.tsx`), cmdk (`command.tsx`), Embla (`carousel.tsx`), react-day-picker (`calendar.tsx`), input-otp (`input-otp.tsx`), react-resizable-panels (`resizable.tsx`), Base UI toast (`toast.tsx`). `sidebar.tsx` is the shadcn sidebar (cookie-persisted open state, 768px mobile breakpoint via `useIsMobile`, `b` shortcut).

The chat/AI primitives — `message`, `message-scroller`, `bubble`, `attachment`, `questionnaire`, `trace`, `marker` — are part of the installed registry; compose those instead of inventing equivalents.

`TooltipProvider` is already mounted in the root layout; do not add another. There is no global `Toaster` mounted yet — `toast.tsx` exports `Toaster` plus the Base UI toast pieces if needed.

Add components through the shadcn CLI (`bunx shadcn add ...`) rather than writing files by hand so style, aliases, and imports stay consistent. For non-obvious APIs, `bunx shadcn docs <name>` returns the matching base-nova docs/examples — Base UI APIs differ from classic Radix shadcn snippets.

### Syntax highlighting (Shiki)

`src/lib/highlighter.tsx` is a custom lazy Shiki setup (shiki core + JS regex engine). Only the languages in its `languages` map are supported — add new ones there (and to `aliases` for short names). It loads `github-light`/`github-dark` with `defaultColor: false`, so tokens render inline `--shiki-light` styles plus `text-(--shiki-light) dark:text-(--shiki-dark)` classes that follow the next-themes `.dark` class.

- `loadHighlighter(language)` → `{ highlight(code, state) }`; returns one React node per line and the trailing `GrammarState` for continuing multiline constructs.
- `highlightCode(code, language)` → one-shot line array, or `null` for unsupported languages.

`src/hooks/use-highlighted-code.ts` wraps the loader for streaming text: it keeps already-completed lines cached and re-tokenizes only the growing tail line from the previous grammar state. Nothing uses it yet — `code-block.tsx` is presentational (copy button, line numbers, line variants), so wiring `useHighlightedCode` into `CodeBlockContent`/`CodeBlockLine` is the intended integration point. Unknown languages fall back to plain split lines.

### Modules (`src/modules/`)

Feature code follows `modules/<area>/<feature>/{index.tsx,_comp/,hooks/}`: the route file only imports and renders the module, and `_comp/` holds private subcomponents. Current examples: `modules/auth/login` and `modules/auth/register` (`index.tsx`, `_comp/*-banner.tsx`, `_comp/*-fields.tsx`, `hooks/use-*-form.ts`), `modules/dash` (`index.tsx`, `_comp/logout-button.tsx`, `hooks/use-logout.ts`). Cross-page auth UI lives in `modules/auth/_shared/`; shared server request helpers live in `modules/auth/server/`.

### Misc

- `src/hooks/use-mobile.ts` — matchMedia hook (`< 768px`), consumed by `sidebar.tsx`.
- Path alias `@/*` → `src/*` (tsconfig); components import each other as `@/components/ui/<name>`.
- `tsconfig.tsbuildinfo` and `next-env.d.ts` are gitignored build artifacts.
