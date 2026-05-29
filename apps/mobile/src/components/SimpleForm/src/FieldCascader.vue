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
    <van-cascader
      v-model="modelValue"
      v-bind="field.cascaderAttrs"
      :field-names="vanFieldNames"
      @finish="popupChange"
      @close="popupChange"
    />
  </van-popup>
</template>

<script setup lang="ts">
import { _assign, _isEmpty } from '@/utils';

defineOptions({
  name: 'FieldCascader',
  inheritAttrs: false,
});

const props = defineProps<{
  field: Record<string, any> & { name: string };
}>();
const field = computed(() => props.field);
const vanFieldNames = computed(() => {
  const fieldNames = { text: 'label', value: 'value', children: 'children' };
  const customFieldNames = field.value.cascaderAttrs.fieldNames;
  if (!_isEmpty(customFieldNames)) {
    _assign(fieldNames, customFieldNames);
  }
  return fieldNames;
});
type CascaderOption = Record<string, any>;

function getSelectedTexts(options: CascaderOption[], value: unknown) {
  const selectedTexts: string[] = [];
  const fieldNames = vanFieldNames.value;
  function forLoop(arr: CascaderOption[]) {
    for (let i = 0, len = arr.length; i < len; i++) {
      const children = arr[i][fieldNames.children];
      if (_isEmpty(children)) {
        if (arr[i][fieldNames.value] === value) {
          selectedTexts.push(arr[i][fieldNames.text]);
          return true;
        }
      } else {
        if (forLoop(children)) {
          selectedTexts.unshift(arr[i][fieldNames.text]);
          return true;
        }
      }
    }
  }
  forLoop(options);
  return selectedTexts.join('/');
}
const modelValue = defineModel<string | number>();
const selectedLabel = computed(() => {
  return getSelectedTexts(field.value.cascaderAttrs.options || [], modelValue.value);
});

const show = ref(false);
const popupChange = () => {
  show.value = !show.value;
};
</script>
