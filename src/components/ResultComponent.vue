<template>
  <div class="kh-moul text-center text-h4">លទ្ធផលនៃការប្រឡង</div>
  <div
    class="kh-khmer text-center text-h6 q-ma-sm"
    :class="props.examResult == 'Pasted' ? 'text-secondary' : 'text-red'"
  >
    {{ props.examResult == 'Pasted' ? pastedMsg : failedMsg }}
  </div>

  <q-tabs
    v-model="tabView"
    dense
    align="center"
    class="shadow-2 text-primary"
    :active-color="props.examResult == 'Pasted' ? 'secondary' : 'red'"
  >
    <q-tab name="schoolViewStyle" label="សាលា" icon="school" class="kh-khmer" />
    <q-tab
      name="ministryViewStyle"
      label="ក្រសួង"
      icon="business"
      class="kh-khmer"
    />
  </q-tabs>

  <q-separator />

  <q-tab-panels v-model="tabView" animated
    ><q-tab-panel name="schoolViewStyle"
      ><SchoolViewStyle
        :examQuestions="props.examQuestions"
        :filterQuestionTypes="filterQuestionTypes"
        :countQuestionType="countQuestionType"
        :countSelectedTrue="countSelectedTrue"
        :student="student"
        :filterSelectedFailedQuestion="filterSelectedFailedQuestion"
        :countTrueAnswer="countTrueAnswer"
      /> </q-tab-panel
    ><q-tab-panel name="ministryViewStyle"
      ><MinistryViewStyle
        :examQuestions="props.examQuestions"
        :filterQuestionTypes="filterQuestionTypes"
        :countQuestionType="countQuestionType"
        :countSelectedTrue="countSelectedTrue"
        :filterSelectedFailedQuestion="filterSelectedFailedQuestion"
        :countTrueAnswer="countTrueAnswer"
        :examResult="examResult"
        :countSelectedFailed="countSelectedFailed" /></q-tab-panel
  ></q-tab-panels>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import SchoolViewStyle from './resultViewStyle/SchoolViewStyle.vue';
import MinistryViewStyle from './resultViewStyle/MinistryViewStyle.vue';
import { Question, Student } from './models';

const props = defineProps<{
  examQuestions: Question[];
  student: Student[];
  examResult: string;
  filterQuestionTypes: Question[];
}>();

const tabView = ref('schoolViewStyle');

const pastedMsg = ref(
  'សូមចូលរួមអប់អរសាទរចំពោះលោកអ្នក ដែលបានជាប់ក្នុងការប្រឡងនេះ!'
);
const failedMsg = ref(
  'សូមចូលរួមសោកស្តាយចំពោះលោកអ្នក ដែលមិនបានជាប់ក្នុងការប្រឡងនេះ! សូមព្យាយាមម្តងទៅ នៅពេលក្រោយ!'
);

function countQuestionType(questionType: string) {
  return props.examQuestions.filter((doc) => doc.questionType === questionType)
    .length;
}

function countSelectedTrue(questionType: string) {
  return props.examQuestions.filter(
    (doc) => doc.questionType === questionType && doc.seleted === true
  ).length;
}

function countSelectedFailed() {
  return props.examQuestions.filter((doc) => doc.seleted === false).length;
}

function filterSelectedFailedQuestion(questionType: string) {
  return props.examQuestions.filter(
    (doc) => doc.questionType === questionType && doc.seleted === false
  );
}

function countTrueAnswer() {
  return props.examQuestions.filter((doc) => doc.seleted === true);
}
</script>

<style lang="scss" scoped></style>
