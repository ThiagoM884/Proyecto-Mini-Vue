<script setup>
  import Sidebar from '@/components/Sidebar.vue';
  import {ref} from 'vue';

  const sidebarOpen = ref(false);
</script>

<template>
    <Sidebar/>
   <!-- <RouterView/> -->
    <main class="main-content">
      <RouterView/>

    </main>

</template>

<style scoped>
  .main-content {
    margin-left: 200px;
    padding: 20px;
  }

  @media (width<=768px) {
    .main-content {
      margin-left: 60px;
    }
  }
</style>
