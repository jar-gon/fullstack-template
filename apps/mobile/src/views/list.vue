<template>
  <div style="margin-bottom: 10px; height: 200px; background-color: aquamarine">
    <van-button type="primary" @click="handleChange">change</van-button>
  </div>
  <simple-list :get-data-fun="getDataFun" :params="params">
    <template #default="slotProps">
      <div style="margin-bottom: 20px; height: 80px; background-color: aqua">
        {{ slotProps.id }} - {{ slotProps.index }}
      </div>
    </template>
  </simple-list>
</template>

<script setup>
const params = reactive({ id: 1 });
const handleChange = () => {
  params.id += 2;
};

const getDataFun = () => {
  return new Promise(resolve => {
    const data = {
      pages: 4,
      list: [
        { id: 0 },
        { id: 1 },
        { id: 2 },
        { id: 3 },
        { id: 4 },
        { id: 5 },
        { id: 6 },
        { id: 7 },
        { id: 8 },
        { id: 9 },
      ],
    };
    setTimeout(() => {
      resolve(data);
    }, 2000);
  });
};
</script>
