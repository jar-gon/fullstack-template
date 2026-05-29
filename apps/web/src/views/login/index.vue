<template>
  <div class="login-page">
    <el-card class="login-card" shadow="always">
      <template #header>
        <div class="login-card__title">全栈模板登录</div>
      </template>
      <el-form :model="form" label-position="top" @keyup.enter="handleLogin">
        <el-form-item label="账号">
          <el-input v-model="form.account" placeholder="请输入账号" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" placeholder="请输入密码" show-password type="password" />
        </el-form-item>
        <el-form-item label="验证码">
          <div class="login-card__captcha-row">
            <el-input v-model="form.captcha" placeholder="请输入验证码" />
            <!-- eslint-disable-next-line vue/no-v-html -- Captcha SVG is returned by the trusted backend endpoint. -->
            <button class="login-card__captcha" type="button" @click="loadCaptcha" v-html="captchaSvg" />
          </div>
        </el-form-item>
        <el-button class="login-card__submit" type="primary" :loading="loading" @click="handleLogin">登录</el-button>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
import { getCaptcha, login } from '@/apis/auth';
import { useAuthStore } from '@/stores';

defineOptions({ name: 'LoginPage' });

const router = useRouter();
const authStore = useAuthStore();
const loading = ref(false);
const captchaSvg = ref('');
const form = reactive({
  account: 'admin',
  password: '123456',
  captcha: '',
});

async function loadCaptcha() {
  captchaSvg.value = await getCaptcha();
}

async function handleLogin() {
  if (!form.account || !form.password || !form.captcha) {
    ElMessage.warning('请完整填写登录信息');
    return;
  }
  loading.value = true;
  try {
    const res = await login(form);
    authStore.setAuth(res.accessToken, res.user);
    ElMessage.success('登录成功');
    await router.replace('/users');
  } finally {
    loading.value = false;
    void loadCaptcha();
  }
}

onMounted(() => {
  void loadCaptcha();
});
</script>

<style lang="scss" scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #172554, #2563eb 52%, #dbeafe);
}

.login-card {
  width: 420px;

  &__title {
    font-weight: 700;
    font-size: 20px;
  }

  &__captcha-row {
    display: flex;
    gap: 12px;
    width: 100%;
  }

  &__captcha {
    overflow: hidden;
    padding: 0;
    width: 120px;
    height: 40px;
    border: 1px solid #dcdfe6;
    border-radius: 4px;
    background: #f8fafc;
    cursor: pointer;
  }

  &__submit {
    width: 100%;
  }
}
</style>
