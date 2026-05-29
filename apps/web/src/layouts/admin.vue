<template>
  <el-container class="layout-admin">
    <el-aside width="220px" class="layout-admin__aside">
      <div class="layout-admin__brand">Fullstack</div>
      <el-menu
        router
        :default-active="route.path"
        background-color="#0f172a"
        text-color="#cbd5e1"
        active-text-color="#fff"
      >
        <el-menu-item index="/users">用户管理</el-menu-item>
        <el-menu-item index="/home">首页</el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="layout-admin__header">
        <span>{{ authStore.user?.account }}</span>
        <el-button type="primary" plain @click="handleLogout">退出登录</el-button>
      </el-header>
      <el-main>
        <slot />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { logout } from '@/apis/auth';
import { useAuthStore } from '@/stores';

defineOptions({ name: 'LayoutAdmin' });

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

async function handleLogout() {
  await logout().catch(() => undefined);
  authStore.clearAuth();
  ElMessage.success('已退出登录');
  await router.replace('/login');
}
</script>

<style lang="scss" scoped>
.layout-admin {
  min-height: 100vh;
  background: #f6f7fb;

  &__aside {
    background: #0f172a;
  }

  &__brand {
    padding-left: 20px;
    height: 56px;
    color: #fff;
    font-weight: 700;
    font-size: 18px;
    line-height: 56px;
  }

  &__header {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 16px;
    background: #fff;
    box-shadow: 0 1px 8px rgb(15, 23, 42, 0.08);
  }
}
</style>
