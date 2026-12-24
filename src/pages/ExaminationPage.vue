<template>
  <div class="q-pa-sm example-row-variable-width font-size">
    <StudentProfileComponent
      :student="student"
      :examStatus="examStatus"
      @emitExamStatue="handleGetEmitExamStatus"
    />
    <div class="row justify-center">
      <!-------start button----->
      <q-btn
        color="secondary"
        icon="play_arrow"
        label="ចាប់ផ្តើមការប្រឡង"
        class="q-mt-xl kh-khmer font-size"
        v-if="examStatus == 'before'"
        @click="handleStartedExam"
      />

      <!-------exam form------->

      <q-card class="my-card" v-if="examStatus == 'started'">
        <q-card-section
          ><QuestionsFormComponent
            :student="student"
            @emitScore="getEmitScore"
            @lastExamQuestions="getEmitLastExamQuestions"
        /></q-card-section>

        <div class="row no-wrap rounded-borders inset-shadow-down bg-grey-2">
          <q-toolbar class="col-12">
            <q-banner class="bg-primary text-white"></q-banner>
            <div class="q-ma-sm kh-khmer text-bold text-subtitle1">
              ចំណាំ : ពណ៌ខៀវជាចម្លើយដែលលោកអ្នកបានជ្រើសរើស!
            </div>
          </q-toolbar>
        </div>
      </q-card>
    </div>

    <!------result form------>
    <div class="row justify-center q-mt-lg">
      <q-card class="my-card" v-if="examStatus == 'finished'">
        <q-card-section>
          <ResultComponent
            :examResult="examResult"
            :examQuestions="examQuestions"
            :student="student"
            :filterQuestionTypes="filterQuestionTypes"
        /></q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Loading } from 'quasar';
import QuestionsFormComponent from 'src/components/QuestionsFormComponent.vue';
import ResultComponent from 'src/components/ResultComponent.vue';
import StudentProfileComponent from 'src/components/StudentProfileComponent.vue';
import { questionTypes } from 'src/composables/QuestionTypes';
import { onMounted, ref } from 'vue';

const studentInfo = localStorage.getItem('student');

const student = studentInfo ? JSON.parse(studentInfo) : '';

const filterQuestionTypes = ref();

const examResult = ref('');

const examStatus = ref('before');

const examQuestions = ref();

function handleStartedExam() {
  Loading.show({
    message: '',
    spinnerColor: 'light-blue-14',
  });

  setTimeout(() => {
    Loading.hide();
    examStatus.value = 'started';
  }, 250);
}

function handleGetEmitExamStatus(data: string) {
  examStatus.value = data;
}

function getEmitScore(score: number) {
  if (student.lisense == 'B') {
    if (score > 35) {
      examResult.value = 'Pasted';
    } else {
      examResult.value = 'Failed';
    }
  } else if (student.lisense == 'A') {
    if (score > 28) {
      examResult.value = 'Pasted';
    } else {
      examResult.value = 'Failed';
    }
  }
}

function getEmitLastExamQuestions(questionData: string[]) {
  examQuestions.value = questionData;
}

onMounted(() => {
  filterQuestionTypes.value = questionTypes.filter((it) => it.status == true);
});
</script>

<style lang="sass" scoped>
.my-card
  width: 85%
  max-width: 85%

.q-banner.row.items-center.bg-primary.text-white

  padding: 0px 3px
  background:#fff

.q-toolbar.row.no-wrap.items-center.col-12
  position: relative
  padding: 0px
  width: 100%
</style>
