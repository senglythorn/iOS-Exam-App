<template>
  <div>
    <div class="row q-col-gutter-xl kh-khmer text-h6">
      <div class="col-8">
        <div class="float-right">
          <span>សំណូរទី:</span> {{ currentQuestion + 1 }} /
          {{ lastExamQuestions.length }}
        </div>
      </div>
      <div class="col-3 q-ml-xl">
        <div class="my-content">
          <span>ប្រភេទ</span> {{ getCurrentQuestion().questionType }}
        </div>
      </div>
    </div>

    <!----button---->
    <div class="row kh-khmer">
      <div class="col-md-8">
        <q-btn
          outline
          align="left"
          class="btn-fixed-width q-ma-sm"
          icon="volume_up"
          size="12px"
          disable
          label="បើកសម្លេងនិយាយ"
        />
        <q-btn
          align="left"
          class="btn-fixed-width"
          color="primary"
          icon="volume_mute"
          size="12px"
          disable
          label="បិទសម្លេងនិយាយ"
        />
      </div>
      <div class="col-md-4 row justify-end">
        <q-btn
          icon="arrow_left"
          outline
          class="q-ma-sm font-size text-weight-reqular"
          label="ត្រឡប់ក្រោយ"
          @click="handlePreviousQuestion"
        />
        <q-btn
          icon-right="arrow_right"
          color="secondary"
          class="q-ma-sm font-size text-weight-reqular"
          label="បន្ទាប់"
          @click="handleNextQuestion"
        />
      </div>
    </div>

    <!----question---->
    <div class="row justify-start text-body1">
      <q-icon
        name="play_circle_filled"
        size="32px"
        color="grey-9"
        class="q-pa-sm"
      />
      <div
        class="col-9 q-pa-sm kh-khmer text-h6"
        v-html="getCurrentQuestion().question"
      ></div>
    </div>

    <!-----answer---->
    <div class="row col-12 text-body1">
      <div class="col-md-9">
        <div class="row justify-start kh-khmer text-h6 q-ma-md">
          <!----A---->
          <div class="col-md-3 q-pa-sm">
            <q-btn
              label="ជ្រើសរើស(ក)"
              style="max-width: 150px; font-size: 20px"
              :class="
                getCurrentQuestion().selectedAnswer == 'optionA'
                  ? 'bg-primary text-white'
                  : ''
              "
              @click="handleClickAnswer('optionA')"
            />
            <!-- <span class="q-pa-md"
              ><q-icon name="play_circle_filled" size="32px" color="grey-9"
            /></span> -->
          </div>
          <div class="col-8 q-pa-sm">
            <q-icon name="play_circle_filled" size="32px" color="grey-9" /> ក-
            {{ getCurrentQuestion().optionA }}
          </div>

          <!-----B------>
          <div class="col-md-3 q-pa-sm">
            <q-btn
              label="ជ្រើសរើស(ខ)"
              style="max-width: 150px; font-size: 20px"
              :class="
                getCurrentQuestion().selectedAnswer == 'optionB'
                  ? 'bg-primary text-white'
                  : ''
              "
              @click="handleClickAnswer('optionB')"
            />
            <!--  <span class="q-pa-md"
              ><q-icon name="play_circle_filled" size="32px" color="grey-9"
            /></span> -->
          </div>
          <div class="col-8 q-pa-sm">
            <q-icon name="play_circle_filled" size="32px" color="grey-9" /> ខ-
            {{ getCurrentQuestion().optionB }}
          </div>

          <!-----C------>
          <div class="col-md-3 q-pa-sm">
            <q-btn
              label="ជ្រើសរើស(គ)"
              style="max-width: 150px; font-size: 20px"
              :class="
                getCurrentQuestion().selectedAnswer == 'optionC'
                  ? 'bg-primary text-white'
                  : ''
              "
              @click="handleClickAnswer('optionC')"
            />
            <!-- <span class="q-pa-md"
              ><q-icon name="play_circle_filled" size="32px" color="grey-9"
            /></span> -->
          </div>
          <div class="col-8 q-pa-sm">
            <q-icon name="play_circle_filled" size="32px" color="grey-9" /> គ-
            {{ getCurrentQuestion().optionC }}
          </div>
        </div>
      </div>

      <!---img----->
      <div class="col-md-2">
        <div class="row justify-end">
          <q-avatar rounded size="200px" font-size="82px" class="shadow-3"
            ><q-img
              style="height: auto; max-width: 250px; background-color: #eeeeee"
              class="rounded-borders fit"
              spinner-color="red"
              fit="contain"
              :src="
                getCurrentQuestion().imageUrl != 'null'
                  ? getPhoto(`img/${getCurrentQuestion().imageUrl}`)
                  : getPhoto(`no-img.jpg`)
              "
          /></q-avatar>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watchEffect } from 'vue';
import { Question, QuestionTypes } from './models';
import { questionTypes } from 'src/composables/QuestionTypes';
import { questions } from 'src/composables/Questions';
import { Loading } from 'quasar';
import getPhoto from 'src/composables/GetPhotoFn';

const props = defineProps(['student']);

const emit = defineEmits(['emitScore', 'lastExamQuestions']);

const currentQuestion = ref(0);

const score = ref(0);

const questionsData = ref<Question[]>(questions);

const questionTypesData = ref<QuestionTypes[]>(questionTypes);

const lisenseType = ref(props.student?.lisense);

const vehicleTypes = ref();

const sortQuestionTypes = ref<QuestionTypes[]>([]);

const questionsDataFilterByQuestionType = ref<Question[]>([]);

const questionsDataFilterByVehicleType = ref<Question[]>([]);

const examQuestions = ref<Question[]>([]);

const lastExamQuestions = ref<Question[]>([]);

if (lisenseType.value == 'A') {
  sortQuestionTypes.value = questionTypesData.value.slice(0, 5);
  vehicleTypes.value = ['Moto', 'Both'];
} else if (lisenseType.value == 'B') {
  sortQuestionTypes.value = questionTypesData.value.slice(0, 5);
  vehicleTypes.value = ['Car', 'Both'];
} else {
  sortQuestionTypes.value = questionTypesData.value;
  vehicleTypes.value = ['Car', 'Both', 'Truck'];
}

function getFilterByQuestionTypes() {
  sortQuestionTypes.value.map((it) => {
    var Q = questionsData.value.filter((i) => i.questionType == it.code);
    Q.map((doc) => {
      questionsDataFilterByQuestionType.value.push(doc);
    });
  });
}

function getFilterByVehicleTypes() {
  vehicleTypes.value.map((type: string) => {
    var V = questionsDataFilterByQuestionType.value.filter(
      (it) => it.vehicleType == type
    );
    V.map((doc) => {
      questionsDataFilterByVehicleType.value.push(doc);
    });
  });
}

function getFilterExamQuestions() {
  const randomQuestionsData = ref<Question[]>([]);
  const orderQuestionsData = ref<Question[]>([]);
  const numberOfQuestion = ref(0);

  ///// Random Questions
  questionsDataFilterByVehicleType.value.map(() => {
    var randomQuestions = Math.floor(
      Math.random() * questionsDataFilterByVehicleType.value.length
    );
    randomQuestionsData.value.push(
      questionsDataFilterByVehicleType.value[randomQuestions]
    );
  });

  //// Cherck Duplicate Question
  randomQuestionsData.value.map((question) => {
    const isDuplicate = examQuestions.value.find(
      (obj) => obj.questionNo == question.questionNo
    );

    if (!isDuplicate) {
      examQuestions.value.push(question);
    }
  });

  //// Get Number of Questions by question types
  sortQuestionTypes.value.map((type) => {
    var X = examQuestions.value.filter((it) => it.questionType == type.code);
    X.map((doc) => {
      var N = X.length;
      if (doc.questionType == 'A') {
        if (lisenseType.value == 'A') {
          numberOfQuestion.value = N - 10;
        } else if (lisenseType.value == 'B') {
          numberOfQuestion.value = N - 15;
        } else {
          numberOfQuestion.value = N - 15;
        }
      } else if (doc.questionType == 'B') {
        numberOfQuestion.value = N - 10;
      } else {
        numberOfQuestion.value = N - 5;
      }
    });

    for (let i: number = numberOfQuestion.value; i < X.length; i++) {
      orderQuestionsData.value.push(X[i]);
      var orderQuestion = orderQuestionsData.value.sort(
        (a, b) => a.questionNo - b.questionNo
      );

      lastExamQuestions.value = orderQuestion;
      console.log(lastExamQuestions.value);
    }
  });
}

function getCurrentQuestion() {
  return lastExamQuestions.value[currentQuestion.value];
}

function handlePreviousQuestion() {
  Loading.show({
    message: '',
    spinnerColor: 'light-blue-14',
  });
  setTimeout(() => {
    Loading.hide();
    if (currentQuestion.value == 0) {
      currentQuestion.value = lastExamQuestions.value.length - 1;
    } else if (currentQuestion.value <= lastExamQuestions.value.length - 1) {
      currentQuestion.value--;
    }
  }, 400);
}

function handleNextQuestion() {
  Loading.show({
    message: '',
    spinnerColor: 'light-blue-14',
  });
  setTimeout(() => {
    Loading.hide();
    if (currentQuestion.value < lastExamQuestions.value.length - 1) {
      currentQuestion.value++;
    } else if (currentQuestion.value == lastExamQuestions.value.length - 1) {
      currentQuestion.value = 0;
    }
  }, 400);
}

function handleClickAnswer(option: string) {
  Loading.show({
    message: '',
    spinnerColor: 'light-blue-14',
  });
  setTimeout(() => {
    Loading.hide();
    /// Set Style to Button
    if (option == 'optionA') {
      getCurrentQuestion().selectedAnswer = 'optionA';
    } else if (option == 'optionB') {
      getCurrentQuestion().selectedAnswer = 'optionB';
    } else {
      getCurrentQuestion().selectedAnswer = 'optionC';
    }

    /// Set score
    if (option == getCurrentQuestion().answer) {
      if (getCurrentQuestion().seleted == false) {
        score.value++;
        getCurrentQuestion().seleted = true;
      }
    } else if (option != getCurrentQuestion().answer) {
      if (getCurrentQuestion().seleted == true) {
        score.value--;
        getCurrentQuestion().seleted = false;
      } else {
        getCurrentQuestion().seleted = false;
      }
    }
  }, 250);
}

getFilterByQuestionTypes();
getFilterByVehicleTypes();
getFilterExamQuestions();
watchEffect(() => {
  emit('lastExamQuestions', lastExamQuestions.value);
  emit('emitScore', score.value);
});
</script>

<style lang="scss" scoped></style>
