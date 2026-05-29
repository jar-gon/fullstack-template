import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, type PluginOption } from 'vite';
import vue from '@vitejs/plugin-vue';
import VueRouter from 'vue-router/vite';
import eslint2 from 'vite-plugin-eslint2';
import basicSsl from '@vitejs/plugin-basic-ssl';
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const workspaceRoot = fileURLToPath(new URL('../..', import.meta.url));
  const { VITE_WEB_PORT, VITE_BASE_URL, VITE_API_PROXY } = loadEnv(mode, workspaceRoot);

  const plugins: PluginOption[] = [
    VueRouter({
      routesFolder: ['src/views'], // 定义生成路由文件夹，默认'src/pages'
      exclude: ['**/components/**'], // 排除views哪些文件或者文件夹不生成路由
      dts: 'src/types/typed-router.d.ts',
    }),
    vue(),
    basicSsl({
      name: 'fullstack-template-web',
      domains: ['b.zmlearn.com'],
    }),
    Components({
      dts: 'src/types/components.d.ts',
      resolvers: [
        ElementPlusResolver(),
      ],
    }),
    AutoImport({
      dts: 'src/types/auto-imports.d.ts',
      eslintrc: {
        enabled: true,
        filepath: './.eslintrc-auto-import.json',
        globalsPropValue: 'readonly',
      },
      imports: [
        {
          vue: [
            'computed',
            'reactive',
            'ref',
            'shallowRef',
            'useSlots',
            'useAttrs',
            'useTemplateRef',
            'watchEffect',
            'watch',
            'toRef',
            'onMounted',
          ],
        },
      ],
      vueTemplate: true,
    }),
  ];

  if (mode === 'development') {
    plugins.push(eslint2({ cache: true }));
  }
  return {
    base: VITE_BASE_URL,
    plugins,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '@fullstack-template/shared': fileURLToPath(new URL('../../packages/shared/src', import.meta.url)),
        '@fullstack-template/frontend-shared': fileURLToPath(
          new URL('../../packages/frontend-shared/src', import.meta.url)
        ),
      },
    },
    server: {
      // 开启 https（使用 @vitejs/plugin-basic-ssl 插件）
      https: {},
      // 端口号
      port: Number(VITE_WEB_PORT) || 5000,
      // 监听所有地址
      host: 'b.zmlearn.com',
      // 服务启动时是否自动打开浏览器
      open: true,
      // 允许跨域
      cors: true,
      // 自定义代理规则
      proxy: {
        '/api': {
          target: VITE_API_PROXY,
          changeOrigin: true,
          // cookieDomainRewrite: {
          //   'zmlearn.com': 'air-class.com',
          // },
        },
      },
    },
    build: {
      rollupOptions: {
        output: {
          entryFileNames: 'assets/js/[name]-[hash].js',
          chunkFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: assetInfo => {
            if (assetInfo.names?.some(name => name.endsWith('.css'))) {
              return 'assets/css/[name]-[hash][extname]';
            }

            return 'assets/[name]-[hash][extname]';
          },
          manualChunks(id) {
            const normalizedId = id.replaceAll('\\', '/');
            if (normalizedId.includes('node_modules/@element-plus/icons-vue')) {
              return 'element-icons';
            }
            if (normalizedId.includes('node_modules/element-plus')) {
              return 'element-plus';
            }
            if (
              normalizedId.includes('node_modules/vue') ||
              normalizedId.includes('node_modules/vue-router') ||
              normalizedId.includes('node_modules/pinia')
            ) {
              return 'vue';
            }
            if (normalizedId.includes('node_modules/lodash-es')) {
              return 'lodash';
            }
            if (normalizedId.includes('node_modules')) {
              return 'vendor';
            }
          },
        },
      },
    },
  };
});
