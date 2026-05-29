# fullstack-template

一个 Yarn workspaces 全栈模板，包含 Vue 3 管理端、Vue 3 移动端、NestJS 后端，以及前后端共享 TypeScript 包。

## 技术栈

- 包管理：Yarn v1 workspaces
- 管理端：Vue 3、Vite 8、TypeScript、Element Plus、Pinia、Vue Router 文件路由
- 移动端：Vue 3、Vite 8、TypeScript、Vant、Pinia、Vue Router 文件路由、px-to-vw 适配
- 后端：NestJS 11、MongoDB、Mongoose、JWT、express-session、Swagger
- 共享包：TypeScript，输出 `dist/` 和类型声明
- 质量工具：ESLint、Stylelint、Prettier、Jest（后端）

## 快速开始

环境要求：Node.js、Yarn v1、本地 MongoDB。

```bash
yarn install
yarn build:packages
yarn seed:admin
yarn dev
```

开发环境默认地址：

```text
web:    https://b.zmlearn.com:5000
mobile: https://b.zmlearn.com:5001
server: http://127.0.0.1:3000
swagger: http://127.0.0.1:3000/api-docs
```

前端开发服务固定使用 `b.zmlearn.com` 和 HTTPS，本地需要配置 hosts，并接受或信任自签名证书：

```text
127.0.0.1 b.zmlearn.com
```

MongoDB 默认连接来自 `apps/server/config/*.yaml`：`mongodb://localhost:27017/fullstack-template`。

## 项目结构

```text
apps/web                 PC 管理端，Vue 3 + Element Plus
apps/mobile              移动端，Vue 3 + Vant
apps/server              NestJS API 服务
packages/shared          共享角色常量和 API/Auth/Common/Page/User 类型
packages/frontend-shared 前端共享 date/env/lodash 工具
```

关键入口：

- `apps/web/src/main.ts`：创建 Vue 应用，安装 Pinia 和 Router，注册全局组件。
- `apps/mobile/src/main.ts`：加载移动端全局样式和 vconsole 配置，安装 Pinia 和 Router。
- `apps/server/src/main.ts`：配置全局 API 前缀、cookie、session、管道、过滤器、响应拦截器和 Swagger。
- `apps/server/src/app.module.ts`：加载 YAML 配置、连接 MongoDB、注册全局鉴权守卫。

## 可用脚本

根目录脚本：

| 命令 | 说明 |
|---|---|
| `yarn dev` | 先构建 `packages/shared`，再同时启动 web、mobile、server |
| `yarn dev:web` | 启动管理端开发服务 |
| `yarn dev:mobile` | 启动移动端开发服务 |
| `yarn dev:server` | 启动后端 watch 服务 |
| `yarn build` | 构建共享包、两个前端和后端 |
| `yarn build:packages` | 构建 `shared` 和 `frontend-shared` |
| `yarn build:web` | 构建管理端 |
| `yarn build:mobile` | 构建移动端 |
| `yarn build:server` | 构建后端 |
| `yarn lint` | 依次运行 web、mobile、server 的 lint |
| `yarn typecheck` | 检查共享包、管理端和移动端类型 |
| `yarn seed:admin` | 通过后端脚本初始化管理员用户 |

常用 workspace 脚本：

| 命令 | 说明 |
|---|---|
| `yarn workspace web quality` | 管理端类型检查、ESLint、Stylelint、Prettier check |
| `yarn workspace mobile quality` | 移动端类型检查、ESLint、Stylelint、Prettier check |
| `yarn workspace server test` | 后端单元测试 |
| `yarn workspace server test:e2e` | 后端 e2e 测试，需要本地 MongoDB |
| `yarn workspace server lint` | 后端 ESLint，并自动修复 |

## 配置说明

- 根目录 `.env*` 被两个 Vite 应用读取，当前包含 `VITE_WEB_PORT`、`VITE_MOBILE_PORT`、`VITE_BASE_URL`、`VITE_ROUTER_HISTORY` 和 `VITE_API_PROXY`。
- 前端 `/api` 代理目标来自 `VITE_API_PROXY`，开发环境默认代理到 `http://127.0.0.1:3000`。
- 后端配置从 `apps/server/config/config.yaml` 加载，并按 `NODE_ENV` 深合并 `config.development.yaml` 或 `config.production.yaml`。
- 后端 `ConfigModule` 设置了 `skipProcessEnv: true`，业务配置不要依赖系统环境变量注入。

## 开发约定

- 前端页面路由由 `vue-router/vite` 从 `src/views` 自动生成，`src/views/**/components/**` 不生成路由。
- 前端生成文件包括 `src/types/typed-router.d.ts`、`src/types/components.d.ts`、`src/types/auto-imports.d.ts` 和 `.eslintrc-auto-import.json`，通常不手动编辑。
- 管理端和移动端当前没有测试脚本，前端改动优先运行对应 workspace 的 `quality`。
- 样式改动需要运行对应 workspace 的 `stylelint`；根目录 `yarn lint` 只覆盖 ESLint。
- 后端普通 Controller 返回值会被统一包装为 `{ code, message, data }`，公开接口需要加 `@Public()`。
