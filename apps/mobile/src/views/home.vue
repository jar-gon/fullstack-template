<template>
  <div>{{ useCounter.count }} - {{ useCounter.doubleCount }}</div>
  <van-button type="primary" @click="useCounter.increment">Add</van-button>
</template>

<script setup>
import { useCounterStore } from '@/stores';

const useCounter = useCounterStore();
</script>
