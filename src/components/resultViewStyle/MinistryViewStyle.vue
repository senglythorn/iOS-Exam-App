<template>
  <q-markup-table :separator="separator">
    <thead style="font-size: 18px">
      <tr class="kh-khmer">
        <th class="text-left" style="font-size: large">ប្រភេទ</th>
        <th class="text-left text-weight-bolder" style="font-size: large">
          ចំនួនសំណួរ
        </th>
        <th class="text-left text-weight-bolder" style="font-size: large">
          ចម្លើយដែលត្រឹមត្រូវ
        </th>
        <th class="text-left text-weight-bolder" style="font-size: large">
          ចម្លើយដែលមិនត្រឹមត្រូវ
        </th>
        <th class="text-left text-weight-bolder" style="font-size: large">
          ផ្សេងៗ
        </th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="(questionType, index) in props.filterQuestionTypes"
        :key="index"
      >
        <td class="text-left" style="font-size: large">
          {{ questionType.code }}
        </td>
        <td class="text-left" style="font-size: large">
          {{ props.countQuestionType(questionType.code) }}
        </td>
        <td class="text-left" style="font-size: large">
          {{ props.countSelectedTrue(questionType.code) }}
        </td>
        <td class="text-left" style="font-size: large">
          {{ props.filterSelectedFailedQuestion(questionType.code).length }}
        </td>
        <td class="text-left">
          <q-btn
            class="text-white kh-khmer"
            label="បង្ហាញ"
            size="16px"
            :class="props.examResult == 'Pasted' ? 'bg-secondary' : 'bg-red'"
            @click="handleShowQuestion(questionType.code)"
          />
        </td>
      </tr>
      <td></td>
      <td class="kh-khmer text-weight-bolder" style="font-size: large">
        សរុបចំនួនសំណួរ: {{ props.examQuestions.length }}
      </td>

      <td class="kh-khmer text-weight-bolder" style="font-size: large">
        សរុបចម្លើយដែលត្រឹមត្រូវ: {{ props.countTrueAnswer().length }}
      </td>

      <td class="kh-khmer text-weight-bolder" style="font-size: large">
        សរុបចម្លើយដែលមិនត្រឹមត្រូវ:
        {{ props.countSelectedFailed() }}
      </td>
    </tbody>
  </q-markup-table>
</template>

<script lang="ts" setup>
import { Dialog } from 'quasar';
import { ref } from 'vue';
import ShowQuestionDialogComponent from '../ShowQuestionDialogComponent.vue';

const props = defineProps([
  'examQuestions',
  'filterQuestionTypes',
  'countQuestionType',
  'countSelectedTrue',
  'filterSelectedFailedQuestion',
  'countTrueAnswer',
  'examResult',
  'countSelectedFailed',
]);

const separator = ref();

function handleShowQuestion(questionType: string) {
  Dialog.create({
    component: ShowQuestionDialogComponent,
    componentProps: {
      examQuestions: props.examQuestions,
      questionType: questionType,
    },
  });
}
</script>

<style lang="scss" scoped></style>
