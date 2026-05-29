<template>
  <a-form ref="FormRef" :model="formData" v-bind="formProperties">
    <template v-for="(field, name) in formItems" :key="name">
      <a-form-item v-if="field.type === 'text'" v-bind="field.itemAttrs">
        <span>{{ field.defaultValue }}</span>
      </a-form-item>
      <a-form-item v-if="field.type === 'input'" :name="name" v-bind="field.itemAttrs">
        <a-input
          v-model:value="formData[name]"
          allow-clear
          :placeholder="field.itemAttrs?.label"
          v-bind="field.attrs"
        />
      </a-form-item>

      <a-form-item v-if="field.type === 'textarea'" :name="name" v-bind="field.itemAttrs">
        <a-textarea v-model:value.trim="formData[name]" :placeholder="field.itemAttrs?.label" v-bind="field.attrs" />
      </a-form-item>

      <a-form-item v-if="field.type === 'inputNumber'" :name="name" v-bind="field.itemAttrs">
        <a-input-number v-model:value="formData[name]" :placeholder="field.itemAttrs?.label" v-bind="field.attrs" />
      </a-form-item>

      <a-form-item v-if="field.type === 'password'" :name="name" v-bind="field.itemAttrs">
        <a-input-password
          v-model:value.trim="formData[name]"
          allow-clear
          :placeholder="field.itemAttrs?.label"
          v-bind="field.attrs"
        />
      </a-form-item>

      <a-form-item v-if="field.type === 'select'" :name="name" v-bind="field.itemAttrs">
        <a-select
          v-model:value="formData[name]"
          allow-clear
          :placeholder="field.itemAttrs?.label"
          v-bind="field.attrs"
        />
      </a-form-item>

      <a-form-item v-if="field.type === 'checkbox'" :name="name" v-bind="field.itemAttrs">
        <a-checkbox-group v-model:value="formData[name]" v-bind="field.attrs" />
      </a-form-item>

      <a-form-item v-if="field.type === 'radio'" :name="name" v-bind="field.itemAttrs">
        <a-radio-group v-model:value="formData[name]" v-bind="field.attrs" />
      </a-form-item>

      <a-form-item v-if="field.type === 'rangePicker'" :name="name" v-bind="field.itemAttrs">
        <a-range-picker v-model:value="formData[name]" allow-clear v-bind="field.attrs" />
      </a-form-item>

      <a-form-item v-if="field.type === 'cascader'" :name="name" v-bind="field.itemAttrs">
        <a-cascader
          v-model:value="formData[name]"
          allow-clear
          show-search
          :placeholder="field.itemAttrs?.label"
          :get-popup-container="(triggerNode: HTMLElement) => getPopupContainer(triggerNode)"
          v-bind="field.attrs"
        />
      </a-form-item>

      <a-form-item v-if="field.type === 'slot'" :name="name" v-bind="field.itemAttrs">
        <slot :name="name" :field="field" :form-data="formData" />
      </a-form-item>
    </template>

    <slot name="action" />
  </a-form>
</template>

<script setup lang="ts">
import { _assign, getPopupContainer } from '@/utils';

type Recordable<T = unknown> = Record<string, T>;
type FormValueType = Record<string, any>;
type FormItemType =
  | 'text'
  | 'input'
  | 'textarea'
  | 'inputNumber'
  | 'password'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'rangePicker'
  | 'cascader'
  | 'slot';

interface FormItem {
  type: FormItemType;
  defaultValue?: unknown;
  itemAttrs?: Record<string, any>;
  attrs?: Record<string, any>;
}

interface FormStates {
  form?: Recordable;
  items?: Record<string, FormItem>;
}

defineOptions({
  name: 'SimpleForm',
  inheritAttrs: false,
});

const props = defineProps<{ formStates: FormStates }>();

const attrs = useAttrs();
const FormRef = useTemplateRef<{ resetFields: () => void }>('FormRef');
const formProperties = ref<Recordable>({});
const formItems = ref<Record<string, FormItem>>(props.formStates.items || {});
const formData = ref<FormValueType>({});

const initFormData = () => {
  const nextData: FormValueType = {};
  Object.keys(formItems.value).forEach(name => {
    nextData[name] = Object.prototype.hasOwnProperty.call(formData.value, name)
      ? formData.value[name]
      : formItems.value[name].defaultValue;
  });
  formData.value = nextData;
};

watchEffect(() => {
  const { form: formProperty = {} } = props.formStates;

  formProperties.value = _assign({}, formProperty || {}, attrs);

  if (!formProperty.layout || formProperty.layout === 'horizontal') {
    formProperties.value.labelCol = formProperty.labelCol || { span: 5, offset: 1 };
    formProperties.value.wrapperCol = formProperty.wrapperCol || { span: 16 };
  }
});

watch(
  () => props.formStates.items,
  items => {
    formItems.value = items || {};
    initFormData();
  },
  { immediate: true, deep: true }
);

// 重置表单
const resetFields = () => {
  FormRef.value?.resetFields();
};

defineExpose({
  resetFields,
});
</script>
