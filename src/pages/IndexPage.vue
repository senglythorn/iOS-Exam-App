<template>
  <q-page padding><StudentListInfoComponent :students="students" /></q-page>
</template>
<script setup lang="ts">
import { Student } from 'src/components/models';
import StudentListInfoComponent from 'src/components/StudentListInfoComponent.vue';
import { studentInfo } from 'src/composables/Student';
import { ref } from 'vue';

defineOptions({
  name: 'IndexPage',
});

const students = ref<Student[]>(studentInfo);
</script>
