<template>
  <component :is="component" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import MainLayout from './layouts/MainLayout.vue';

defineOptions({
  name: 'App',
  components: { MainLayout },
});

const component = ref('MainLayout');
</script>
