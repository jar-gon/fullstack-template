<template>
  <a-table
    :row-key="rowKey"
    bordered
    size="small"
    :show-sorter-tooltip="false"
    :loading="loading"
    :data-source="dataList"
    :pagination="aPagination"
    :scroll="aScroll"
    :row-selection="mergedRowSelection"
    v-bind="$attrs"
    @change="tableChange"
  >
    <template v-for="render in renderArr" #[render]="record">
      <slot :name="render" v-bind="record" />
    </template>
  </a-table>
</template>

<script setup lang="ts">
import { _assign } from '@/utils';

type Recordable<T = unknown> = Record<string, T>;
type RowKey = string | number;
type TableRowKey = string | ((record: Recordable) => RowKey);
type TableChangeHandler = (pagination?: PaginationState, filters?: Recordable, sorter?: Recordable | Recordable[]) => void;

interface PaginationState {
  current?: number;
  pageSize?: number;
  total?: number;
  showSizeChanger?: boolean;
  showQuickJumper?: boolean;
  showTotal?: (total: number) => string;
  pageSizeOptions?: number[];
}

interface TableFieldMap {
  pageNo: string;
  pageSize: string;
  total: string;
  list: string;
  sortField: string;
  sortType: string;
}

interface SimpleTableProps {
  rowSelection?: Recordable | null;
  pagination?: PaginationState;
  getDataFun: (params: Recordable) => Promise<Recordable>;
  scroll?: Recordable;
  fieldsMap?: Partial<TableFieldMap>;
  immediate?: boolean;
  rowKey?: TableRowKey;
}

defineOptions({
  name: 'SimpleTable',
  inheritAttrs: false,
});

/**
 * rowSelection 列表项是否可选择
 * pagination 分页器
 * columns 表格列的配置描述,必传到$attrs里面
 * getDataFun 获取列表数据方法
 * scroll 设置横向或纵向滚动
 * fieldsMap 各个字段map
 * immediate 是否在挂载时立即请求数据，默认 true
 * rowKey 表格行唯一标识，默认 id
 */

const {
  rowSelection = null,
  pagination = {},
  getDataFun,
  scroll = {},
  fieldsMap = {},
  immediate = true,
  rowKey = 'id',
} = defineProps<SimpleTableProps>();

const slots = useSlots();
const renderArr = Object.keys(slots);

const emit = defineEmits<{
  handleData: [type: string];
  onChange: [filters: Recordable];
  select: [selectedRowKeys: RowKey[]];
}>();

const aPagination = reactive({
  current: 1,
  pageSize: 10,
  total: 0,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number) => `Total ${total}`,
  pageSizeOptions: [10, 20, 30, 40, 50],
});

const aScroll: Recordable = { scrollToFirstRowOnChange: true, x: true, y: 390 };

// 列表项选择变化处理
const selectedRowKeys = ref<RowKey[]>([]);
const onSelectChange = (selectedRowKey: RowKey[]) => {
  selectedRowKeys.value = selectedRowKey;
  emit('select', selectedRowKey);
};
const aRowSelection = {
  selectedRowKeys,
  type: 'checkbox' as const,
  onChange: onSelectChange,
  columnWidth: 50,
};
const mergedRowSelection = computed(() =>
  rowSelection ? { ..._assign({}, aRowSelection, rowSelection), selectedRowKeys: selectedRowKeys.value } : undefined
);

// 根据实际需求配置排序字段
const sorterParams = reactive({
  sortField: '',
  sortType: '',
});

const fieldMap = reactive<TableFieldMap>({
  pageNo: 'pageNo',
  pageSize: 'pageSize',
  total: 'total',
  list: 'list',
  sortField: 'sortField',
  sortType: 'sortType',
});

_assign(fieldMap, fieldsMap);
_assign(aPagination, pagination);
_assign(aScroll, scroll);

const dataList = shallowRef<Recordable[]>([]);
const loading = ref(false);
let requestId = 0;
const handleData = (list: Recordable[], total: number, type: string) => {
  dataList.value = list;
  aPagination.total = total;
  loading.value = false;
  emit('handleData', type);
};

const _getDataFun = (params: Recordable = {}) => {
  const currentRequestId = ++requestId;
  loading.value = true;
  const pages: Recordable = {};
  const sorter: Recordable = {};
  pages[fieldMap.pageNo] = aPagination.current;
  pages[fieldMap.pageSize] = aPagination.pageSize;
  sorter[fieldMap.sortField] = sorterParams.sortField;
  sorter[fieldMap.sortType] = sorterParams.sortType;
  getDataFun({ ...params, ...pages, ...sorter })
    .then(resData => {
      if (currentRequestId !== requestId) return;
      const list = (resData && resData[fieldMap.list]) || [];
      const total = (resData && resData[fieldMap.total]) || 0;
      handleData(Array.isArray(list) ? (list as Recordable[]) : [], Number(total), 'resolve');
    })
    .catch(() => {
      if (currentRequestId !== requestId) return;
      handleData([], 0, 'reject');
    });
};

onMounted(() => {
  if (immediate) {
    _getDataFun();
  }
});

// 重置分页器获取列表数据
const searchData = (params: Recordable) => {
  aPagination.current = 1;
  _getDataFun(params);
};

// 分页，排序变化处理
const tableChange: TableChangeHandler = (pagination, filters, sorter) => {
  const currentSorter = Array.isArray(sorter) ? sorter[0] : sorter;
  sorterParams.sortField = String(currentSorter?.field || '');
  sorterParams.sortType = typeof currentSorter?.order === 'string' ? currentSorter.order.replace('end', '') : '';
  aPagination.current = pagination?.current ?? 1;
  aPagination.pageSize = pagination?.pageSize ?? 10;
  _getDataFun();
  emit('onChange', filters || {});
};

// 重置选择框
function resetSelectedRowKeys() {
  selectedRowKeys.value = [];
  emit('select', []);
}

defineExpose({
  resetSelectedRowKeys,
  searchData,
});
</script>
