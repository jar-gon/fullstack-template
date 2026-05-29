# vue-mobile-base

一个面向移动端的 Vue 3 基础项目，集成 Vite、TypeScript、Vant、Pinia、自动路由、组件/API 自动导入、vw 适配、Axios 请求封装，以及 `SimpleForm`、`SimpleList` 两个全局业务组件示例。

## 技术栈

- Vue 3 + `<script setup>`
- Vite 8 + TypeScript strict
- Vue Router 5，使用 `vue-router/vite` 从 `src/views` 自动生成路由
- Pinia + `pinia-plugin-persistedstate`
- Vant 4，使用 `@vant/auto-import-resolver` 按需导入
- Axios、Dayjs、Lodash ES
- Sass、PostCSS、ESLint、Stylelint、Prettier、Husky、lint-staged

## 快速开始

环境要求：Node.js、Yarn v1。项目使用 `yarn.lock` v1，`.yarnrc` 已配置 npmmirror 镜像源。

```sh
yarn install
yarn dev
```

开发服务默认读取 `.env.development` 的 `VITE_PORT = 5000`，访问 `https://b.zmlearn.com:5000`。本地需要将 `b.zmlearn.com` 映射到 `127.0.0.1`，并信任 `@vitejs/plugin-basic-ssl` 生成的自签名证书。

## 项目结构

```text
src/
  apis/              接口模块
  assets/            静态资源
  components/        公共组件与全局组件注册
  router/            路由创建与自定义路由
  stores/            Pinia store，已启用持久化插件
  styles/            全局样式：reset.css、theme.css、main.scss
  types/             类型声明和插件生成声明
  utils/             request、env、vconsole、日期和 lodash 工具
  views/             页面组件，参与自动路由生成
```

应用入口是 `src/main.ts`：加载全局样式，创建 Vue 应用，安装 Pinia 和 Router，注册全局组件后挂载到 `#app`。

## 可用脚本

| 命令 | 说明 |
|---|---|
| `yarn dev` | 启动开发服务 |
| `yarn build` | 执行 `vue-tsc --noEmit` 后进行生产构建 |
| `yarn preview` | 预览构建产物 |
| `yarn typecheck` | TypeScript 类型检查 |
| `yarn lint` | ESLint 检查 |
| `yarn lint:fix` | ESLint 自动修复 |
| `yarn stylelint` | Stylelint 检查 `src/**/*.{html,vue,css,scss,sass}` |
| `yarn stylelint:fix` | Stylelint 自动修复 |
| `yarn format` | Prettier 格式化全仓库 |
| `yarn quality` | 类型检查、ESLint、Stylelint、Prettier check |
| `yarn fix` | format -> lint:fix -> stylelint:fix -> format |

项目当前没有测试脚本。

## 路由

- `src/router/custom.ts` 提供根路径重定向到 `/home` 和兜底重定向到 `/404`。
- `src/views` 下的页面由 `vue-router/vite` 自动生成路由，`src/views/**/components/**` 会被排除。
- 最终路由顺序是 `[...customRouters, ...routes]`。
- `VITE_ROUTER_HISTORY` 控制路由模式；值不是 `hash` 时使用 history 模式。

## 自动生成文件

运行开发服务时，Vite 插件可能更新以下文件：

- `src/types/typed-router.d.ts`
- `src/types/components.d.ts`
- `src/types/auto-imports.d.ts`
- `.eslintrc-auto-import.json`

新增页面、Vant 组件或自动导入 API 后，如类型声明或 ESLint globals 漂移，可短暂运行 `yarn dev` 重新生成。

## 组件与自动导入

- Vue 常用 API 已在 `vite.config.ts` 中配置自动导入。
- Vant 组件和 API 通过 `VantResolver` 自动按需导入。
- 全局业务组件目前只有 `SimpleForm` 和 `SimpleList`，在 `src/components/registerGlobComp.ts` 注册。新增全局组件时，需要同步更新 `eslint.config.js` 的 `globals`。

## 样式与移动端适配

- `.postcssrc.cjs` 使用 `postcss-px-to-viewport-8-plugin`，仅转换 `src/` 下的样式。
- 设计稿宽度是 `750px`，`font-size` 不转换。
- `src/styles/theme.css` 和 `node_modules` 不参与 px 到 vw 转换。
- Stylelint 配置了 CSS 属性顺序，改样式后建议运行 `yarn stylelint` 或 `yarn stylelint:fix`。

## 请求与代理

- `src/utils/request.ts` 基于 Axios，`baseURL: '/'`，超时时间 30000ms。
- 请求拦截器当前写死 `token: 'abc'`。
- 响应 `code` 为 `0` 或 `200` 视为成功，否则使用 Vant `showToast` 提示。
- 开发环境代理在 `vite.config.ts` 中读取 `.env.development` 的 `VITE_PROXY_DOMAIN`，当前 `/api` 转发到 `https://p-test.zmlearn.com`。

## 代码规范与 Git Hooks

- Prettier：120 列、单引号、`arrowParens: avoid`、ES5 trailing comma。
- ESLint：Vue 组件定义名 PascalCase，模板组件名 kebab-case，`vue/multi-word-component-names` 已关闭。
- TypeScript 开启 `strict`；`@typescript-eslint/no-explicit-any` 已关闭；未使用参数可用 `_` 前缀。
- Husky：pre-commit 执行 `yarn lint-staged --no-revert`，pre-push 执行 `yarn typecheck`，commit-msg 使用 conventional commits。
