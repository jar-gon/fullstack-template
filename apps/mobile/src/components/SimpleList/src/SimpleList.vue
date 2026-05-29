<template>
  <van-pull-refresh v-model="pullLoading" v-bind="pullAttrs" @refresh="onRefresh">
    <van-list
      v-model:loading="listLoading"
      v-model:error="error"
      class="simple-list"
      :finished="finished"
      v-bind="defaultListAttrs"
      @load="_updateView"
    >
      <template v-for="(item, index) in list" :key="getRowKey(item, index)">
        <slot v-bind="{ ...(item as Record<string, unknown>), index }" />
      </template>
    </van-list>
  </van-pull-refresh>
</template>

<script setup lang="ts">
import { _assign, _debounce } from '@/utils';

// 定义组件的基本信息
defineOptions({
  name: 'SimpleList',
  inheritAttrs: false,
});

// 获取props
const { params, getDataFun, pageSize, fieldsMap, listAttrs, rowKey } = defineProps({
  params: {
    type: Object,
    default: () => {
      return {};
    },
  },
  getDataFun: {
    type: Function,
    required: true,
    // default: () => {
    //   return new Promise(resolve => {
    //     resolve({
    //       list: [],
    //       pages: 0,
    //     });
    //   });
    // },
  },
  pageSize: {
    type: Number,
    default: () => {
      return 10;
    },
  },
  fieldsMap: {
    type: Object,
    default: () => {
      return {};
    },
  },
  pullAttrs: {
    type: Object,
    default: () => {
      return {};
    },
  },
  listAttrs: {
    type: Object,
    default: () => {
      return {};
    },
  },
  rowKey: {
    type: [String, Function],
    default: 'id',
  },
});

const pagination = reactive({
  pageNo: 1,
  pageSize,
  pages: 0,
});

const fieldMap = reactive({
  pageNo: 'pageNo',
  pageSize: 'pageSize',
  pages: 'pages',
  list: 'list',
});

const defaultListAttrs = reactive({
  finishedText: '没有更多了',
  errorText: '请求失败，点击重新加载',
  offset: 50,
});

_assign(fieldMap, fieldsMap);
_assign(defaultListAttrs, listAttrs);

const pullLoading = ref(false);
const listLoading = ref(false);
const error = ref(false);
const finished = ref(false);
const list = shallowRef<Record<string, unknown>[]>([]);
let requestId = 0;

const getRowKey = (item: Record<string, unknown>, index: number) => {
  if (typeof rowKey === 'function') {
    return rowKey(item, index);
  }
  return item[rowKey] ?? index;
};

const updateView = () => {
  const currentRequestId = ++requestId;
  const pageParams: Record<string, number> = {};
  pageParams[fieldMap.pageNo] = pagination.pageNo;
  pageParams[fieldMap.pageSize] = pagination.pageSize;
  getDataFun({ ...params, ...pageParams })
    .then((resData: Record<string, any>) => {
      if (currentRequestId !== requestId) {
        return;
      }
      pullLoading.value = false;
      listLoading.value = false;
      const dataList = resData[fieldMap.list] || [];
      const pages = Number(resData[fieldMap.pages] || 0);
      list.value = list.value.concat(dataList);
      pagination.pages = pages;
      if (pagination.pageNo >= pages || dataList.length === 0) {
        finished.value = true;
      }
      pagination.pageNo++;
    })
    .catch(() => {
      if (currentRequestId !== requestId) {
        return;
      }
      pullLoading.value = false;
      listLoading.value = false;
      error.value = true;
    });
};

const _updateView = _debounce(updateView);
const onRefresh = () => {
  pagination.pageNo = 1;
  finished.value = false;
  list.value = [];
  _updateView();
};

watch(
  () => params,
  () => {
    onRefresh();
  },
  { deep: true }
);
</script>

<style lang="scss" scoped>
.simple-list {
  min-height: 100px;
}
</style>
