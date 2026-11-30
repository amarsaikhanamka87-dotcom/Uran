# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Stack (planned): Next.js (App Router) · React · TypeScript · Tailwind · shadcn/ui · zod.

## Commands

```bash
npm run dev         # http://localhost:3000
npm run lint        # eslint . (fails on any rule break below)
npm run typecheck   # tsc --noEmit
npm run build       # production build; run all three before finishing
```

## The team's rules (enforced, not optional)

1. **1 file = 1 job**: each file exports exactly one runtime thing (component, hook, function, server
   action, const, class). Context / provider / hook are separate files. One server action per
   `"use server"` file. No barrel `index.ts`; import the exact file. Lint: `local/one-logic-per-file`
   (`eslint/one-logic-per-file.mjs`) + `react/no-multi-comp`. Details: `.claude/rules/one-file-one-job.md`.
2. **Max 150 lines per file**: `.claude/hooks/max-lines.mjs` blocks bigger writes; ESLint `max-lines`.
3. **Every page owns its folder**: `page.tsx` + `_components/` (UI used only by that page) +
   `_features/` (business logic & hooks for that page, no JSX). Folders only when needed. Shared UI
   (2+ pages) → `src/components/<area>/`; shared logic and DB queries → `src/lib/<domain>/`.
   Never put `_components`/`_features` directly in a route group. Details: `.claude/rules/page-structure.md`.
4. **No hard-coded data**: real data comes from the DB/API. Only page copy and settings in
   `src/lib/constants.ts` are fixed.
5. Never read or print `.env*` files (a deny rule exists); `.env.example` lists the key names.

## Coding rules

| Rule                               | Bad                               | Good                                             |
| ---------------------------------- | --------------------------------- | ------------------------------------------------ |
| No `any`                           | `(data: any)`                     | `(data: Post)`                                   |
| Names say what it is               | `d`, `flag`, `handle()`           | `posts`, `isLoading`, `savePost()`               |
| Return early                       | 3 nested `if`                     | `if (!user) return;` then the main code          |
| Small files                        | one 600-line page                 | one component per file, under 150 lines (rule 2) |
| Check input on the server          | trust `req.body`                  | check it with `zod` first                        |
| Catch errors from outside services | app crashes when Pinecone is slow | `try/catch`, friendly message to the user        |
| Never show raw errors              | "PostgresError: relation..."      | "Could not save. Try again."                     |
| No leftover logs                   | `console.log(user)` in a commit   | delete it before commit                          |

Checking input on the server:

```ts
const Body = z.object({ text: z.string().min(1).max(2000) });

const parsed = Body.safeParse(await req.json());
if (!parsed.success)
  return Response.json({ error: "Text is empty or too long." }, { status: 400 });
```

## Folder structure

```
src/
  app/(main)/                 route group: only layout.tsx + page folders
    (home)/                   home page (URL stays /)
      page.tsx                data + auth, renders _components
      _components/<Name>.tsx  UI used only by this page, one component per file
      _features/<name>.ts     logic & hooks of this page, one function/hook per file
    <page>/                   same layout for every page
  components/<area>/<Name>.tsx   shared UI used by 2+ pages
  components/ui/              shadcn (generated, exempt)
  lib/<domain>/<fnName>.ts    shared logic, DB queries, external services
  lib/constants.ts            settings values only
  types/<domain>.ts           shared types only
```

Building or converting a page: use the `page-structure` skill.
