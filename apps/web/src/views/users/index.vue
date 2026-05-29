<template>
  <div class="users-page">
    <el-card shadow="never">
      <div class="users-page__toolbar">
        <el-input
          v-model="query.account"
          clearable
          placeholder="搜索账号"
          style="width: 240px"
          @keyup.enter="loadList"
        />
        <el-button type="primary" @click="loadList">查询</el-button>
        <el-button @click="resetQuery">重置</el-button>
        <el-button type="success" @click="openCreate">新增用户</el-button>
      </div>
      <el-table v-loading="loading" :data="dataList" border>
        <el-table-column prop="account" label="账号" min-width="160" />
        <el-table-column prop="role" label="角色" width="140">
          <template #default="{ row }">
            <el-tag :type="row.role === Role.ADMIN ? 'danger' : 'info'">{{ roleText(row.role) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" min-width="180">
          <template #default="{ row }">
            {{ formatUserDateTime(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button link type="primary" @click="openEdit(userRow(row))">编辑</el-button>
            <el-button link type="danger" @click="handleDelete(userRow(row))">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        v-model:current-page="query.pageNo"
        v-model:page-size="query.pageSize"
        class="users-page__pager"
        layout="total, sizes, prev, pager, next"
        :total="total"
        @current-change="loadList"
        @size-change="loadList"
      />
    </el-card>

    <el-dialog v-model="dialogVisible" :title="editingUser ? '编辑用户' : '新增用户'" width="420px">
      <el-form :model="form" label-position="top">
        <el-form-item label="账号">
          <el-input v-model="form.account" />
        </el-form-item>
        <el-form-item v-if="!editingUser" label="密码">
          <el-input v-model="form.password" show-password type="password" />
        </el-form-item>
        <el-form-item label="角色">
          <el-select v-model="form.role" style="width: 100%">
            <el-option v-for="item in roleOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus';
import { Role, roleOptions, type UserInfo } from '@fullstack-template/shared';
import { createUser, deleteUser, getUserList, updateUser } from '@/apis/user';
import { formatDateTime } from '@/utils';

defineOptions({ name: 'UsersPage' });
definePage({ meta: { layout: 'admin' } });

const loading = ref(false);
const saving = ref(false);
const dialogVisible = ref(false);
const editingUser = ref<UserInfo | null>(null);
const dataList = ref<UserInfo[]>([]);
const total = ref(0);
const query = reactive({ pageNo: 1, pageSize: 10, account: '' });
const form = reactive({ account: '', password: '', role: Role.USER });

function roleText(role: Role) {
  return roleOptions.find(item => item.value === role)?.label || role;
}

function formatUserDateTime(date?: string) {
  return date ? formatDateTime(date) : '-';
}

function userRow(row: unknown) {
  return row as UserInfo;
}

async function loadList() {
  loading.value = true;
  try {
    const res = await getUserList({ ...query, account: query.account || undefined });
    dataList.value = res.dataList;
    total.value = res.total;
  } finally {
    loading.value = false;
  }
}

function resetQuery() {
  query.pageNo = 1;
  query.account = '';
  void loadList();
}

function openCreate() {
  editingUser.value = null;
  Object.assign(form, { account: '', password: '', role: Role.USER });
  dialogVisible.value = true;
}

function openEdit(user: UserInfo) {
  editingUser.value = user;
  Object.assign(form, { account: user.account, password: '', role: user.role });
  dialogVisible.value = true;
}

async function handleSave() {
  if (!form.account || (!editingUser.value && !form.password)) {
    ElMessage.warning('请完整填写用户信息');
    return;
  }
  saving.value = true;
  try {
    if (editingUser.value) {
      await updateUser(editingUser.value.id, { account: form.account, role: form.role });
    } else {
      await createUser({ account: form.account, password: form.password, role: form.role });
    }
    ElMessage.success('保存成功');
    dialogVisible.value = false;
    await loadList();
  } finally {
    saving.value = false;
  }
}

async function handleDelete(user: UserInfo) {
  await ElMessageBox.confirm(`确认删除用户 ${user.account}？`, '提示', { type: 'warning' });
  await deleteUser(user.id);
  ElMessage.success('删除成功');
  await loadList();
}

onMounted(() => {
  void loadList();
});
</script>

<style lang="scss" scoped>
.users-page {
  &__toolbar {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
  }

  &__pager {
    justify-content: flex-end;
    margin-top: 16px;
  }
}
</style>
