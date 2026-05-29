# vue-web-base

基于 Vue 3、Vite、TypeScript 的前端基础工程，内置文件路由、动态布局、Pinia 持久化、Ant Design Vue 按需解析、Axios 请求封装，以及 `SimpleForm`、`SimpleTable` 等基础组件。

## 技术栈

- Vue 3 + `<script setup>` + TypeScript strict
- Vite 8 + `@vitejs/plugin-vue` + `@vitejs/plugin-basic-ssl`
- Vue Router 5，使用 `vue-router/vite` 从 `src/views` 生成文件路由
- Pinia + `pinia-plugin-persistedstate`
- Ant Design Vue 4 + `@ant-design/icons-vue`
- Axios、Dayjs、Lodash ES、Sass
- ESLint flat config、Stylelint、Prettier、Husky、lint-staged、commitlint

## 快速开始

项目使用 Yarn v1，`yarn.lock` 是 v1 lockfile，`.yarnrc` 使用 npm 镜像源。

```sh
yarn install
yarn dev
```

开发服务使用 HTTPS，host 固定为 `b.zmlearn.com`，端口来自 `VITE_PORT`（当前 env 文件为 `5000`，Vite fallback 为 `5173`）。本地需要配置 hosts：`127.0.0.1 b.zmlearn.com`，并接受或信任自签名证书。

## 可用脚本

| 命令 | 说明 |
|---|---|
| `yarn dev` | 启动 Vite 开发服务 |
| `yarn build` | 执行 `vue-tsc --noEmit` 后构建生产产物 |
| `yarn preview` | 本地预览构建产物 |
| `yarn typecheck` | TypeScript 类型检查 |
| `yarn lint` | ESLint 检查 |
| `yarn lint:fix` | ESLint 自动修复 |
| `yarn stylelint` | Stylelint 检查 Vue/HTML/CSS/SCSS/Sass |
| `yarn stylelint:fix` | Stylelint 自动修复 |
| `yarn format` | Prettier 格式化整个项目 |
| `yarn quality` | 类型检查 + ESLint + Stylelint + Prettier check |
| `yarn fix` | Prettier + ESLint fix + Stylelint fix + Prettier |

当前没有配置测试脚本。聚焦检查示例：

```sh
yarn eslint src/views/home.vue
yarn stylelint "src/components/**/*.vue"
```

## 项目结构

```text
src/
  apis/        接口模块
  assets/      静态资源与 iconfont
  components/  公共组件与全局组件注册
  layouts/     default/admin 布局与 LayoutWrapper
  router/      自定义路由与自动路由组合
  stores/      Pinia store
  styles/      全局样式与变量
  types/       全局类型与插件生成声明
  utils/       环境判断、请求封装、通用工具
  views/       页面组件，参与自动路由生成
```

入口是 `src/main.ts`：加载 `ant-design-vue/dist/reset.css` 和 `src/styles/main.scss`，安装 Pinia、Router，注册全局组件后挂载到 `#app`。`src/App.vue` 使用 `LayoutWrapper` 包裹 `router-view`。

## 路由与布局

- `src/router/custom.ts` 配置根路径重定向到 `/home`，兜底路由重定向到 `/404`。
- `vue-router/vite` 扫描 `src/views` 生成路由，并排除 `src/views/**/components/**`。
- 路由模式由 `VITE_ROUTER_HISTORY` 控制，非 `hash` 时使用 history 模式。
- 布局由 `route.meta.layout` 选择，默认 `default`，当前可用 `default` 和 `admin`。
- 页面内可用 `definePage({ meta: { layout: 'admin' } })` 指定布局。

## 自动导入与生成文件

- `ref`、`reactive`、`computed`、`watch`、`watchEffect`、`useTemplateRef`、`onMounted` 等 Vue API 已配置自动导入。
- Ant Design Vue 组件通过 `AntDesignVueResolver({ importStyle: false })` 自动解析，无需手动导入组件样式。
- `@` 指向 `src`。
- `src/types/typed-router.d.ts`、`src/types/components.d.ts`、`src/types/auto-imports.d.ts`、`.eslintrc-auto-import.json` 会在开发或构建时生成，不应手动维护。

## 请求与代理

`src/utils/request.ts` 基于 Axios，`baseURL` 为 `/`，超时 `30000ms`，请求头 token 当前写死为 `abc`。响应成功码认 `0` 或 `200`，失败使用 Ant Design Vue `message.error` 提示。

开发环境代理在 `vite.config.ts` 中读取 `.env.development` 的 `VITE_PROXY_DOMAIN`，当前 `/api` 转发到 `https://p-test.zmlearn.com`。

## 代码规范与提交

- Prettier：120 列、单引号、`arrowParens: avoid`、ES5 trailing comma、忽略 HTML 空白敏感性。
- ESLint：Vue 组件定义名 PascalCase，模板组件名 kebab-case，允许单词组件名，`any` 可用。
- Stylelint：启用 SCSS/Vue 规则和自定义 CSS 属性顺序，改样式后应运行 `yarn stylelint`。
- Git hooks：pre-commit 执行 `yarn lint-staged --no-revert`，pre-push 执行 `yarn typecheck`，commit-msg 执行 commitlint。
- 提交信息使用 conventional commits。
