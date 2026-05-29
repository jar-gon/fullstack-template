<template>
  <simple-form ref="simpleFormRef" class="simple-form" :form-fields="formFields" @submit="onSubmit">
    <template #action>
      <div class="form-button">
        <van-button
          class="form-button"
          type="primary"
          round
          block
          :loading="loading"
          :disabled="loading"
          native-type="submit"
        >
          提交
        </van-button>
      </div>
    </template>
  </simple-form>
</template>

<script setup lang="ts">
import formFields from './config';

const loading = ref(false);

const simpleFormRef = useTemplateRef<SimpleForm>('simpleFormRef');
const onSubmit = (values: unknown) => {
  console.info(values, simpleFormRef.value?.formData, 'guojun');
};
</script>

<style lang="scss" scoped>
.simple-form {
  padding: var(--van-padding-md) 0;
}

.form-button {
  padding: var(--van-padding-md);
}
</style>
