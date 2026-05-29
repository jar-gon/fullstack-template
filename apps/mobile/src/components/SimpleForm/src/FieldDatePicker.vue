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
    <van-date-picker v-model="modelValue" v-bind="field.datePickerAttrs" @confirm="popupChange" @cancel="popupChange" />
  </van-popup>
</template>

<script setup lang="ts">
defineOptions({
  name: 'FieldDatePicker',
  inheritAttrs: false,
});

defineProps<{
  field: Record<string, any> & { name: string };
}>();

const modelValue = defineModel<string[]>({ default: () => [] });
const selectedLabel = computed(() => {
  return modelValue.value.join('/');
});

const show = ref(false);
const popupChange = () => {
  show.value = !show.value;
};
</script>
