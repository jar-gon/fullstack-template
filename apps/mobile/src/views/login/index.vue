<template>
  <div class="login-page">
    <div class="login-page__hero">
      <div class="login-page__title">全栈模板</div>
      <div class="login-page__desc">移动端用户与角色管理</div>
    </div>
    <van-form class="login-page__form" @submit="handleLogin">
      <van-cell-group inset>
        <van-field v-model="form.account" name="account" label="账号" placeholder="请输入账号" />
        <van-field v-model="form.password" name="password" label="密码" placeholder="请输入密码" type="password" />
        <van-field v-model="form.captcha" name="captcha" label="验证码" placeholder="请输入验证码">
          <template #button>
            <!-- eslint-disable-next-line vue/no-v-html -- Captcha SVG is returned by the trusted backend endpoint. -->
            <button class="login-page__captcha" type="button" @click="loadCaptcha" v-html="captchaSvg" />
          </template>
        </van-field>
      </van-cell-group>
      <div class="login-page__submit">
        <van-button block round type="primary" native-type="submit" :loading="loading">登录</van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { showSuccessToast, showToast } from 'vant';
import { getCaptcha, login } from '@/apis/auth';
import { useAuthStore } from '@/stores';

defineOptions({ name: 'LoginPage' });

const router = useRouter();
const authStore = useAuthStore();
const loading = ref(false);
const captchaSvg = ref('');
const form = reactive({ account: 'admin', password: '123456', captcha: '' });

async function loadCaptcha() {
  captchaSvg.value = await getCaptcha();
}

async function handleLogin() {
  if (!form.account || !form.password || !form.captcha) {
    showToast('请完整填写登录信息');
    return;
  }
  loading.value = true;
  try {
    const res = await login(form);
    authStore.setAuth(res.accessToken, res.user);
    showSuccessToast('登录成功');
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
  padding: 96px 24px 24px;
  min-height: 100vh;
  background: linear-gradient(180deg, #dbeafe 0%, #f7f8fa 42%);

  &__hero {
    margin-bottom: 40px;
    text-align: center;
  }

  &__title {
    color: #172554;
    font-weight: 700;
    font-size: 30px;
  }

  &__desc {
    margin-top: 10px;
    color: #64748b;
    font-size: 15px;
  }

  &__captcha {
    overflow: hidden;
    padding: 0;
    width: 120px;
    height: 40px;
    border: 0;
    background: #fff;

    :deep(svg) {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  &__submit {
    margin: 28px 16px 0;
  }
}
</style>
