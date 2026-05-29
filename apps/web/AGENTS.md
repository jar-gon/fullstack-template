# AGENTS.md

## Package Manager

- Use Yarn v1 only. `yarn.lock` is a v1 lockfile and `.yarnrc` points to `https://registry.npmmirror.com`; do not use npm for installs.
- No test script exists in `package.json`; do not invent `yarn test`.

## Commands

| Task | Command |
|---|---|
| Install | `yarn install` |
| Dev server | `yarn dev` |
| Build | `yarn build` (`vue-tsc --noEmit && vite build`) |
| Preview build | `yarn preview` |
| Type check | `yarn typecheck` |
| Lint | `yarn lint` / `yarn lint:fix` |
| Style lint | `yarn stylelint` / `yarn stylelint:fix` |
| Format | `yarn format` |
| Full check | `yarn quality` |
| One-pass fix | `yarn fix` |
| Focused checks | `yarn eslint src/views/home.vue`; `yarn stylelint "src/components/**/*.vue"` |

## Hooks

- `pre-commit`: `yarn lint-staged --no-revert`.
- `pre-push`: `yarn typecheck`.
- `commit-msg`: `yarn commitlint --edit "$1"`; conventional commits are enforced.

## Dev Server

- Vite HTTPS is enabled with `@vitejs/plugin-basic-ssl`; host is hardcoded to `b.zmlearn.com` and port is `VITE_PORT` (env files set `5000`, fallback is `5173`).
- Local development needs a hosts entry for `127.0.0.1 b.zmlearn.com` and acceptance/trust of the self-signed cert.
- `/api` proxy is hardcoded in `vite.config.ts` to `https://p-test.zmlearn.com`; `VITE_PROXY_DOMAIN*` values in `.env.development` are not read by Vite config.

## Generated Files

`vite.config.ts` regenerates these during dev/build. Do not edit them by hand:

- `src/types/typed-router.d.ts`
- `src/types/components.d.ts`
- `src/types/auto-imports.d.ts`
- `.eslintrc-auto-import.json`

## Architecture

- Entry is `src/main.ts`: imports Ant Design reset CSS and `src/styles/main.scss`, installs Pinia with persisted-state plugin, installs router, registers global components, then mounts `#app`.
- `src/App.vue` wraps `router-view` in `LayoutWrapper`; layouts are selected from `src/layouts/index.ts` by `route.meta.layout`, defaulting to `default`. Available layouts: `default`, `admin`.
- Routes combine `src/router/custom.ts` with file routes from `vue-router/vite` scanning `src/views`; `src/views/**/components/**` is excluded. Custom routes redirect root to `/home` and catch-all to `/404`.
- Set route meta in page SFCs with `definePage({ meta: { layout: 'admin' } })` from unplugin-vue-router.
- Router mode comes from `src/utils/env.ts`: history unless `VITE_ROUTER_HISTORY=hash`.
- Axios wrapper is `src/utils/request.ts`: `baseURL: '/'`, timeout `30000`, hardcoded request header token `abc`, success codes `0` or `200`, failures via Ant Design Vue `message.error`.
- Global components registered in `src/components/registerGlobComp.ts`: `SimpleForm`, `SimpleTable`, `Iconfont`, `MenuFoldOutlined`, `MenuUnfoldOutlined`.
- Global API/list types live in `src/types/global.d.ts` and are available without imports.

## Code Style

- TypeScript is strict. `@typescript-eslint/no-explicit-any` is disabled, so `any` is allowed when useful.
- Vue APIs listed in `vite.config.ts` are auto-imported; do not manually import common APIs such as `ref`, `reactive`, `computed`, `watch`, `watchEffect`, `useTemplateRef`, or `onMounted`.
- Ant Design Vue components are auto-resolved with `AntDesignVueResolver({ importStyle: false })`; do not manually import Ant component styles.
- Use alias `@` for `src` imports.
- Vue component definitions must be PascalCase; template component names must be kebab-case; single-word component names are allowed.
- Prettier uses 120 columns, single quotes, `arrowParens: avoid`, ES5 trailing commas, and `htmlWhitespaceSensitivity: ignore`.
- Stylelint enforces a custom CSS property order; run `yarn stylelint` after style changes, not only `yarn lint`.
