<template>
  <div class="layout-default">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'LayoutDefault' });
</script>

<style lang="scss" scoped>
.layout-default {
  min-height: 100vh;
}
</style>
