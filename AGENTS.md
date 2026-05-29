# AGENTS.md

## Package Manager

- Use Yarn v1 from the repository root. `yarn.lock` is a v1 lockfile and `.yarnrc` points to `https://registry.npmmirror.com`; do not install with npm.
- This is a Yarn workspaces repo: apps live in `apps/*`, shared packages live in `packages/*`.
- Root `yarn dev` first builds `@fullstack-template/shared`, then starts web, mobile, and server concurrently.

## Root Commands

- Install: `yarn install`
- Start everything: `yarn dev`
- Start one app: `yarn dev:web`, `yarn dev:mobile`, or `yarn dev:server`
- Build all: `yarn build`
- Build shared packages only: `yarn build:packages`
- Build one target: `yarn build:web`, `yarn build:mobile`, or `yarn build:server`
- Lint all apps: `yarn lint`
- Typecheck shared packages plus frontends: `yarn typecheck`
- Seed admin user through the server workspace: `yarn seed:admin`

## Workspace Boundaries

- `apps/web`: Vue 3 admin app with Element Plus. Entry is `src/main.ts`; Vite aliases `@fullstack-template/shared` and `@fullstack-template/frontend-shared` to package `src` during dev/build.
- `apps/mobile`: Vue 3 mobile app with Vant and px-to-vw conversion. Entry is `src/main.ts`; aliases match the web app.
- `apps/server`: NestJS 11 API. Real entrypoints are `src/main.ts` and `src/app.module.ts`.
- `packages/shared`: exported domain constants and API/auth/common/page/user types from `src/index.ts`.
- `packages/frontend-shared`: frontend-only date/env/lodash helpers from `src/index.ts`.
- Package builds emit `dist/`; consumers declare package exports from `dist`, so build packages before workflows that rely on packaged output instead of Vite aliases.

## Frontend Notes

- Root env files are loaded by both Vite apps from the workspace root. `VITE_WEB_PORT=5000`, `VITE_MOBILE_PORT=5001`, `VITE_BASE_URL=./`, `VITE_ROUTER_HISTORY=history`, and `VITE_API_PROXY=http://127.0.0.1:3000` in development.
- Both Vite dev servers use HTTPS via `@vitejs/plugin-basic-ssl`, host `b.zmlearn.com`, and require a local hosts entry: `127.0.0.1 b.zmlearn.com`.
- File routes are generated from `src/views` by `vue-router/vite`; `src/views/**/components/**` is excluded.
- Do not hand-edit generated frontend files: `src/types/typed-router.d.ts`, `src/types/components.d.ts`, `src/types/auto-imports.d.ts`, or `.eslintrc-auto-import.json`.
- Web and mobile have no test scripts. Use `yarn workspace web quality` or `yarn workspace mobile quality` for full frontend checks.
- Style changes need the workspace `stylelint` script; root `yarn lint` only runs ESLint.
- Mobile `.postcssrc.cjs` converts `px` to `vw` only under `src/`, uses a `750px` design width, and excludes `font-size`, `src/styles/theme.css`, and `node_modules`.

## Server Notes

- Server config loads `apps/server/config/config.yaml` and deep-merges `config/config.<NODE_ENV>.yaml`; `ConfigModule.forRoot({ skipProcessEnv: true })` means business config does not come from process env.
- MongoDB is configured in YAML as `mongodb://localhost:27017/fullstack-template`; dev, `seed:admin`, and e2e tests need that local service.
- `nest-cli.json` copies `config/*.yaml` into `dist/config`; keep that asset rule in sync if config files move.
- `src/main.ts` sets the global API prefix from `API_PREFIX` (`api`) and Swagger from `swagger.path` (`/api-docs`).
- Global `ValidationPipe({ transform: true, stopAtFirstError: true })`, `HttpFilter`, and `Response` interceptor are enabled. Controllers should usually return raw data and let the interceptor wrap `{ code, message, data }`.
- `AuthGuard` and `RolesGuard` are global `APP_GUARD`s; public endpoints must use `@Public()`.
- JWT is read from `Authorization: Bearer <token>`. Login may write an `accessToken` cookie, but the guard does not authenticate from cookies.
- Unit tests: `yarn workspace server test`. E2e: `yarn workspace server test:e2e` and requires MongoDB.

## Formatting And Hooks

- Root Prettier uses 120 columns, single quotes, `arrowParens: avoid`, ES5 trailing commas, and `htmlWhitespaceSensitivity: ignore`.
- Conventional commits are configured by root `commitlint.config.ts`; individual app READMEs/AGENTS mention Husky hooks, but no `.husky/` directory exists at the repository root currently.
- More detailed app-specific instructions already exist in `apps/web/AGENTS.md`, `apps/mobile/AGENTS.md`, and `apps/server/AGENTS.md`; prefer executable config when those files conflict with current scripts or env names.
