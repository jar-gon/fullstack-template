<template>
  <div class="users-page">
    <van-nav-bar title="用户管理" :right-text="authStore.user?.account" />
    <van-search v-model="query.account" placeholder="搜索账号" show-action @search="reload" @cancel="resetQuery">
      <template #action>
        <span @click="reload">搜索</span>
      </template>
    </van-search>
    <van-pull-refresh v-model="refreshing" @refresh="reload">
      <van-list v-model:loading="loading" :finished="finished" finished-text="没有更多了" @load="loadList">
        <van-cell v-for="user in dataList" :key="user.id" class="users-page__card">
          <template #title>
            <div class="users-page__account">{{ user.account }}</div>
          </template>
          <template #label>
            <div class="users-page__meta">创建时间：{{ formatUserDateTime(user.createdAt) }}</div>
          </template>
          <template #value>
            <van-tag :type="user.role === Role.ADMIN ? 'danger' : 'primary'">{{ roleText(user.role) }}</van-tag>
          </template>
          <div class="users-page__actions">
            <van-button size="small" type="primary" plain @click="openEdit(user)">编辑</van-button>
            <van-button size="small" type="danger" plain @click="handleDelete(user)">删除</van-button>
          </div>
        </van-cell>
      </van-list>
    </van-pull-refresh>

    <div class="users-page__footer">
      <van-button round type="primary" @click="openCreate">新增用户</van-button>
      <van-button round plain @click="handleLogout">退出</van-button>
    </div>

    <van-popup v-model:show="popupVisible" round position="bottom">
      <van-form class="users-page__form" @submit="handleSave">
        <div class="users-page__form-title">{{ editingUser ? '编辑用户' : '新增用户' }}</div>
        <van-cell-group inset>
          <van-field v-model="form.account" name="account" label="账号" placeholder="请输入账号" />
          <van-field
            v-if="!editingUser"
            v-model="form.password"
            name="password"
            label="密码"
            placeholder="请输入密码"
            type="password"
          />
          <van-field name="role" label="角色">
            <template #input>
              <van-radio-group v-model="form.role" direction="horizontal">
                <van-radio v-for="item in roleOptions" :key="item.value" :name="item.value">{{ item.label }}</van-radio>
              </van-radio-group>
            </template>
          </van-field>
        </van-cell-group>
        <div class="users-page__submit">
          <van-button block round type="primary" native-type="submit" :loading="saving">保存</van-button>
        </div>
      </van-form>
    </van-popup>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { showConfirmDialog, showSuccessToast, showToast } from 'vant';
import { Role, roleOptions, type UserInfo } from '@fullstack-template/shared';
import { logout } from '@/apis/auth';
import { createUser, deleteUser, getUserList, updateUser } from '@/apis/user';
import { useAuthStore } from '@/stores';
import { formatDateTime } from '@/utils';

defineOptions({ name: 'UsersPage' });

const router = useRouter();
const authStore = useAuthStore();
const loading = ref(false);
const refreshing = ref(false);
const finished = ref(false);
const saving = ref(false);
const popupVisible = ref(false);
const editingUser = ref<UserInfo | null>(null);
const dataList = ref<UserInfo[]>([]);
const query = reactive({ pageNo: 1, pageSize: 10, account: '' });
const form = reactive({ account: '', password: '', role: Role.USER });
let requestId = 0;

function roleText(role: Role) {
  return roleOptions.find(item => item.value === role)?.label || role;
}

function formatUserDateTime(date?: string) {
  return date ? formatDateTime(date) : '-';
}

async function loadList() {
  const currentRequestId = ++requestId;
  const { pageNo } = query;
  try {
    const res = await getUserList({ ...query, pageNo, account: query.account || undefined });
    if (currentRequestId !== requestId) {
      return;
    }
    if (pageNo === 1) {
      dataList.value = res.dataList;
    } else {
      dataList.value.push(...res.dataList);
    }
    finished.value = dataList.value.length >= res.total;
    query.pageNo = pageNo + 1;
  } finally {
    if (currentRequestId === requestId) {
      loading.value = false;
      refreshing.value = false;
    }
  }
}

function reload() {
  query.pageNo = 1;
  finished.value = false;
  refreshing.value = true;
  void loadList();
}

function resetQuery() {
  query.account = '';
  reload();
}

function openCreate() {
  editingUser.value = null;
  Object.assign(form, { account: '', password: '', role: Role.USER });
  popupVisible.value = true;
}

function openEdit(user: UserInfo) {
  editingUser.value = user;
  Object.assign(form, { account: user.account, password: '', role: user.role });
  popupVisible.value = true;
}

async function handleSave() {
  if (!form.account || (!editingUser.value && !form.password)) {
    showToast('请完整填写用户信息');
    return;
  }
  saving.value = true;
  try {
    if (editingUser.value) {
      await updateUser(editingUser.value.id, { account: form.account, role: form.role });
    } else {
      await createUser({ account: form.account, password: form.password, role: form.role });
    }
    showSuccessToast('保存成功');
    popupVisible.value = false;
    reload();
  } finally {
    saving.value = false;
  }
}

async function handleDelete(user: UserInfo) {
  await showConfirmDialog({ title: '确认删除', message: `确认删除用户 ${user.account}？` });
  await deleteUser(user.id);
  showSuccessToast('删除成功');
  reload();
}

async function handleLogout() {
  await logout().catch(() => undefined);
  authStore.clearAuth();
  await router.replace('/login');
}
</script>

<style lang="scss" scoped>
.users-page {
  padding-bottom: 88px;
  min-height: 100vh;
  background: #f7f8fa;

  &__card {
    margin: 10px 12px;
    border-radius: 12px;
  }

  &__account {
    color: #1f2937;
    font-weight: 700;
    font-size: 16px;
  }

  &__meta {
    margin-top: 6px;
  }

  &__actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 12px;
  }

  &__footer {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    display: grid;
    gap: 10px;
    grid-template-columns: 1fr 96px;
    padding: 12px 16px 18px;
    background: #fff;
    box-shadow: 0 -4px 16px rgb(15, 23, 42, 0.08);
  }

  &__form {
    padding: 20px 0 28px;
  }

  &__form-title {
    margin-bottom: 16px;
    color: #1f2937;
    font-weight: 700;
    font-size: 18px;
    text-align: center;
  }

  &__submit {
    margin: 24px 16px 0;
  }
}
</style>
