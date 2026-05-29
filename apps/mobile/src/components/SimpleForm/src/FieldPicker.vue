<template>
  <van-field
    v-model="selectedLabel"
    :name="field.name"
    :placeholder="field.attrs.label"
    readonly
    is-link
    v-bind="field.attrs"
    @click="popupChange"
  />

  <van-popup v-model:show="show" round position="bottom" v-bind="field.popupAttrs">
    <van-picker
      v-model="modelValue"
      v-bind="field.pickerAttrs"
      :columns-field-names="vanColumnsFieldNames"
      @confirm="popupChange"
      @cancel="popupChange"
    />
  </van-popup>
</template>

<script setup lang="ts">
import { _assign, _isArray, _isEmpty } from '@/utils';

defineOptions({
  name: 'FieldPicker',
  inheritAttrs: false,
});

const props = defineProps<{
  field: Record<string, any> & { name: string };
}>();

const field = computed(() => props.field);
const vanColumnsFieldNames = computed(() => {
  const fieldNames = { text: 'label', value: 'value', children: 'children' };
  const {
    pickerAttrs: { columnsFieldNames },
  } = field.value;
  if (!_isEmpty(columnsFieldNames)) {
    _assign(fieldNames, columnsFieldNames);
  }
  return fieldNames;
});
type PickerOption = Record<string, any>;

function getSelectedTexts(columns: PickerOption[] | PickerOption[][], values: unknown[]) {
  const selectedTexts: string[] = [];
  const columnsFieldNames = vanColumnsFieldNames.value;
  values.forEach((value, index) => {
    const { [index]: currentColumns } = columns;
    const subColumns = (_isArray(currentColumns) ? currentColumns : columns) as PickerOption[];
    for (let i = 0, len = subColumns.length; i < len; i++) {
      if (subColumns[i][columnsFieldNames.value] === value) {
        selectedTexts.push(subColumns[i][columnsFieldNames.text]);
        return;
      }
    }
  });
  return selectedTexts.join('/');
}

const modelValue = defineModel<(string | number)[]>();
const selectedLabel = computed(() => {
  return getSelectedTexts(field.value.pickerAttrs.columns || [], modelValue.value || []);
});

const show = ref(false);
const popupChange = () => {
  show.value = !show.value;
};
</script>
