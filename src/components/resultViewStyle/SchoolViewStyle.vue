<template>
  <div class="row justify-between items-center">
    <div class="col-2">
      <q-card class="bg-grey-3"
        ><q-breadcrumbs
          active-color="black"
          style="font-size: 18px"
          class="q-ma-md bg-grey-3 kh-khmer"
          v-for="(questionType, index) in props.filterQuestionTypes"
          :key="index"
          ><q-breadcrumbs-el
            :label="
              'ពិន្ទុ' +
              ' ' +
              questionType?.code +
              ' ' +
              '=' +
              ' ' +
              props.countSelectedTrue(questionType.code)
            " /><q-breadcrumbs-el
            :label="props.countQuestionType(questionType.code)"
        /></q-breadcrumbs>

        <q-separator size="2px" />
        <q-breadcrumbs
          active-color="black"
          style="font-size: 18px"
          class="q-ma-md text-weight-medium kh-khmer"
        >
          <q-breadcrumbs-el
            :label="`សរុប` + ` ` + props.countTrueAnswer().length"
          />
          <q-breadcrumbs-el :label="props.examQuestions.length" />
        </q-breadcrumbs>

        <q-separator dark inset size="2px" />
        <div class="text-left q-pa-sm text-weight-bold">
          <span class="kh-odorMeanChey">ពិន្ទុជាប់ជាមធ្យម</span> =
          {{ pastedScore }}
        </div>
      </q-card>
    </div>

    <div class="col-9">
      <q-card flat
        ><q-card-section class="kh-odorMeanChey text-center"
          >ចម្លើយដែលមិនត្រឹមត្រូវ ឬមិនបានជ្រើសរើស</q-card-section
        ><q-card-section
          ><q-markup-table
            ><thead></thead>
            <tbody>
              <tr
                v-for="(questionType, i) in props.filterQuestionTypes"
                :key="i"
              >
                <td
                  class="text-left"
                  style="padding: 2px 3px"
                  v-for="(q, index) in props.filterSelectedFailedQuestion(
                    questionType.code
                  )"
                  :key="q"
                >
                  <q-btn
                    class="text-white"
                    :class="q.selectedAnswer == 'null' ? 'bg-red' : 'bg-red-4'"
                    @click="handleShowQuestion(q.questionNo)"
                    >{{ q.questionType }}-{{ index + 1 }}
                  </q-btn>
                </td>
              </tr>
            </tbody></q-markup-table
          ></q-card-section
        ></q-card
      >
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watchEffect } from 'vue';
import ShowAnswerDialogComponent from '../ShowAnswerDialogComponent.vue';
import { Dialog } from 'quasar';

const props = defineProps([
  'examQuestions',
  'filterQuestionTypes',
  'filterSelectedFailedQuestion',
  'countQuestionType',
  'countSelectedTrue',
  'student',
  'countTrueAnswer',
]);

const pastedScore = ref(0);

function handleShowQuestion(questionNo: number) {
  Dialog.create({
    component: ShowAnswerDialogComponent,
    componentProps: {
      examQuestions: props.examQuestions,
      questionNo: questionNo,
    },
  });
}

watchEffect(() => {
  if (props.student?.lisense == 'A') {
    pastedScore.value = 27;
  } else if (props.student?.lisense == 'B') {
    pastedScore.value = 35;
  } else {
    pastedScore.value = 42;
  }
});
</script>

<style lang="scss" scoped></style>
