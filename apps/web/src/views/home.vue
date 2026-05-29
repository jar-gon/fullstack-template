<template>
  <div>{{ useCounter.count }} - {{ useCounter.doubleCount }}</div>
  <a-button @click="useCounter.increment">Add</a-button>
</template>

<script setup lang="ts">
import { useCounterStore } from '@/stores';

const useCounter = useCounterStore();
</script>
