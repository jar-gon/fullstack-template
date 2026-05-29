<template>
  <van-form required="auto" v-bind="$attrs">
    <van-cell-group inset>
      <template v-for="(field, name) in fieldsMap" :key="name">
        <van-field
          v-if="['text', 'tel', 'digit', 'number', 'password', 'textarea'].includes(field.type)"
          v-model="formData[name]"
          :name="name"
          :placeholder="field.label"
          clearable
          v-bind="field"
        />

        <van-field v-if="field.type === 'radio'" :name="name" v-bind="field.attrs">
          <template #input>
            <van-radio-group v-model="formData[name]" icon-size="16" direction="horizontal" v-bind="field.groupAttrs">
              <van-radio
                v-for="option in field.data"
                :key="option.value"
                :name="option.value"
                :disabled="option.disabled"
              >
                {{ option.label }}
              </van-radio>
            </van-radio-group>
          </template>
        </van-field>

        <van-field v-if="field.type === 'checkbox'" :name="name" v-bind="field.attrs">
          <template #input>
            <van-checkbox-group
              v-model="formData[name]"
              icon-size="16"
              direction="horizontal"
              shape="square"
              v-bind="field.groupAttrs"
            >
              <van-checkbox
                v-for="option in field.data"
                :key="option.value"
                :name="option.value"
                :disabled="option.disabled"
              >
                {{ option.label }}
              </van-checkbox>
            </van-checkbox-group>
          </template>
        </van-field>

        <van-field v-if="field.type === 'switch'" :name="name" v-bind="field.attrs">
          <template #input>
            <van-switch v-model="formData[name]" size="20" v-bind="field.switchAttrs" />
          </template>
        </van-field>

        <van-field v-if="field.type === 'stepper'" :name="name" v-bind="field.attrs">
          <template #input>
            <van-stepper v-model="formData[name]" button-size="24" v-bind="field.stepperAttrs" />
          </template>
        </van-field>

        <van-field v-if="field.type === 'rate'" :name="name" v-bind="field.attrs">
          <template #input>
            <van-rate v-model="formData[name]" v-bind="field.rateAttrs" />
          </template>
        </van-field>

        <van-field v-if="field.type === 'slider'" :name="name" v-bind="field.attrs">
          <template #input>
            <van-slider v-model="formData[name]" button-size="20" v-bind="field.sliderAttrs" />
          </template>
        </van-field>

        <van-field v-if="field.type === 'uploader'" :name="name" v-bind="field.attrs">
          <template #input>
            <van-uploader v-model="formData[name]" :after-read="afterRead" v-bind="field.uploaderAttrs" />
          </template>
        </van-field>

        <field-calendar v-if="field.type === 'calendar'" v-model="formData[name]" :field="{ ...field, name }" />

        <field-cascader v-if="field.type === 'cascader'" v-model="formData[name]" :field="{ ...field, name }" />

        <field-picker v-if="field.type === 'picker'" v-model="formData[name]" :field="{ ...field, name }" />

        <field-date-picker v-if="field.type === 'datePicker'" v-model="formData[name]" :field="{ ...field, name }" />

        <field-time-picker v-if="field.type === 'timePicker'" v-model="formData[name]" :field="{ ...field, name }" />

        <template v-if="field.type === 'slot'">
          <slot :name="name" />
        </template>
      </template>
    </van-cell-group>
    <slot name="action" />
  </van-form>
</template>

<script setup lang="ts">
import type { FormFields } from '../types';
import FieldCalendar from './FieldCalendar.vue';
import FieldCascader from './FieldCascader.vue';
import FieldDatePicker from './FieldDatePicker.vue';
import FieldPicker from './FieldPicker.vue';
import FieldTimePicker from './FieldTimePicker.vue';

defineOptions({
  name: 'SimpleForm',
  inheritAttrs: false,
});

const props = defineProps<{
  formFields: FormFields;
}>();

const fieldsMap = computed(() => props.formFields as Record<string, Record<string, any>>);

const formData = ref<Record<string, any>>({});

watch(
  () => props.formFields,
  fields => {
    const data: Record<string, any> = {};
    Object.keys(fields).forEach(key => {
      data[key] = formData.value[key] ?? fields[key].defaultValue;
    });
    formData.value = data;
  },
  { immediate: true, deep: true }
);

const afterRead = (file: unknown) => {
  console.info(file);
};

defineExpose({
  formData,
});
</script>
