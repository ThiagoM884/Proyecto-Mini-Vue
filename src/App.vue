<script setup>
  import Header from '@/components/Header.vue';
</script>

<template>
  <Header/>
  <p>Current path: {{$route.fullPath}}</p>
  <RouterView/>
</template>

<style scoped></style>
