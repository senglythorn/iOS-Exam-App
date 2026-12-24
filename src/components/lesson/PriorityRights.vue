<template>
  <div><LessonComponent :questions="filterQuestions" :columns="col" /></div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { QTableProps } from 'quasar';
import { questions } from 'src/composables/Questions';
import LessonComponent from '../LessonComponent.vue';

const filterQuestions = ref();

const col = ref<QTableProps['columns']>([
  {
    name: 'no',
    align: 'left',
    label: 'ល.រ',
    field: 'no',
    style: 'font-size:18px',
  },

  {
    name: 'question',
    align: 'left',
    label: 'សំនួរ',
    field: 'question',
    style: 'font-size:18px',
  },
  {
    name: 'imageUrl',
    align: 'center',
    label: 'រូបថត',
    field: 'imageUrl',
  },

  {
    name: 'answerString',
    align: 'left',
    label: 'ចម្លើយ',
    field: 'answerString',
    style: 'font-size:18px',
  },
  {
    name: 'action',
    align: 'left',
    label: 'បង្ហាញ',
    field: 'action',
  },
]);

onMounted(() => {
  filterQuestions.value = questions.filter((it) => it.questionType === 'C');
});
</script>

<style lang="scss" scoped></style>
