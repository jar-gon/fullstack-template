<template>
  <van-field
    v-model="selectedLabel"
    :name="field.name"
    :placeholder="field.attrs.label"
    readonly
    is-link
    v-bind="field.attrs"
    @click="show = true"
  />

  <van-calendar
    v-model:show="show"
    :default-date="modelValue"
    round
    :show-confirm="showConfirm"
    v-bind="field.calendarAttrs"
    @confirm="onConfirm"
  />
</template>

<script setup lang="ts">
import { _isArray, formatDate } from '@/utils';

defineOptions({
  name: 'FieldCalendar',
  inheritAttrs: false,
});

const props = defineProps<{
  field: Record<string, any> & { name: string };
}>();

const field = computed(() => props.field);
const showConfirm = computed(() => field.value.calendarAttrs.type === 'multiple');

type CalendarValue = Date | Date[];

const modelValue = defineModel<CalendarValue>();
const selectedLabel = computed(() => {
  if (_isArray(modelValue.value)) {
    return modelValue.value
      .map(date => {
        return formatDate(date);
      })
      .join(showConfirm.value ? ',' : ' - ');
  }
  if (!modelValue.value) {
    return '';
  }
  return formatDate(modelValue.value);
});

const show = ref(false);
const onConfirm = (date: CalendarValue) => {
  modelValue.value = date;
  show.value = false;
};
</script>
