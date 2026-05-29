# AGENTS.md

## Package Manager And Scripts

- **Yarn v1 only**. `yarn.lock` is v1; `.yarnrc` points at npmmirror. Do not use npm.
- **No test runner** exists. Do not invent `test` commands.
- Scripts in `package.json` are the source of truth.

### Key Commands

| Purpose | Command |
|---|---|
| Install | `yarn install` |
| Dev server | `yarn dev` |
| Build | `yarn build` (runs `vue-tsc --noEmit` then `vite build`) |
| Type check | `yarn typecheck` |
| ESLint | `yarn lint` / `yarn lint:fix` |
| Stylelint | `yarn stylelint` / `yarn stylelint:fix` |
| Format | `yarn format` |
| Full check | `yarn quality` (typecheck + lint + stylelint + prettier check) |
| One-pass fix | `yarn fix` (format -> lint:fix -> stylelint:fix -> format again) |
| Focused lint | `yarn eslint src/views/home.vue` or `yarn stylelint "src/components/**/*.vue"` |

### Git Hooks

- **pre-commit**: `yarn lint-staged --no-revert`
- **pre-push**: `yarn typecheck`
- **commit-msg**: `yarn commitlint --edit "$1"`; conventional commits enforced by `commitlint.config.ts`.

## Dev Server Quirks

- HTTPS is always on via `@vitejs/plugin-basic-ssl`; host is locked to `b.zmlearn.com`.
- Port comes from `VITE_PORT`; `.env`, `.env.development`, and `.env.production` currently set `5000`; `vite.config.ts` only falls back to `5173` when env is missing.
- Local setup must map `b.zmlearn.com` -> `127.0.0.1` and trust the self-signed cert.
- Proxy is hardcoded in `vite.config.ts`: `/api` -> `https://p-test.zmlearn.com`. The `VITE_PROXY_DOMAIN*` env vars in `.env.development` are not read.

## Generated Files

`vite.config.ts` plugins emit files that may change when routes, Vant components, or auto-imports change:

- `src/types/typed-router.d.ts` (`vue-router/vite` route types)
- `src/types/components.d.ts` (`unplugin-vue-components`)
- `src/types/auto-imports.d.ts` (`unplugin-auto-import`)
- `.eslintrc-auto-import.json` (globals for ESLint)

If these drift after code changes, run `yarn dev` briefly to regenerate them.

## Routing

- Routes are auto-generated from `src/views` by `vue-router/vite`; `src/views/**/components/**` is excluded.
- `src/router/custom.ts` adds the root redirect to `/home` and catch-all redirect to `/404`.
- Custom routes are placed before auto-routes in `src/router/index.ts` (`[...customRouters, ...routes]`).
- `VITE_ROUTER_HISTORY` controls history mode via `src/utils/env.ts`; any value other than `hash` uses `createWebHistory`.

## Architecture

- Entry: `src/main.ts` loads styles (`reset.css` -> `theme.css` -> `main.scss`), creates the Vue app, installs Pinia with persisted state, installs Router, registers global components, then mounts.
- VConsole is dynamically loaded in non-production by importing `src/utils/vconfig.ts`.
- HTTP client: `src/utils/request.ts` uses Axios with `baseURL: '/'`, a hardcoded `token: 'abc'`, success codes `0` or `200`, and Vant `showToast` on failure.
- Global components are only `SimpleForm` and `SimpleList`, registered in `src/components/registerGlobComp.ts`. Adding one also requires updating the `globals` block in `eslint.config.js`.

## CSS And Mobile Adaptation

- `.postcssrc.cjs` converts `px` -> `vw` only for files under `src/`.
- Design width is `750px`; `font-size` is excluded from conversion.
- `src/styles/theme.css` and `node_modules` are excluded from viewport conversion.
- Style changes need `yarn stylelint`; `yarn lint` does not check CSS property ordering.

## Code Style

- TypeScript `strict: true` is enabled; `@typescript-eslint/no-explicit-any` is off.
- Prettier: 120 print width, single quotes, `arrowParens: avoid`, ES5 trailing commas, `htmlWhitespaceSensitivity: ignore`.
- ESLint flat config (`eslint.config.js`): Vue component definition names are PascalCase, template component names are kebab-case, and `vue/multi-word-component-names` is off.
- Stylelint uses a custom `stylelint-order` property order; run `yarn stylelint:fix` before manually reordering large style blocks.
- Unused vars with an `_` prefix are allowed (`argsIgnorePattern: '^_'`).
