<template>
  <q-dialog
    ref="dialogRef"
    backdrop-filter="blur(6px)"
    transition-duration="600"
  >
    <q-card class="q-dialog-plugin my-card">
      <div class="q-pa-md">
        <div class="q-gutter-md">
          <q-carousel
            v-model="slide"
            transition-prev="slide-right"
            transition-next="slide-left"
            swipeable
            animated
            control-type="unelevated"
            control-color="amber"
            padding
            arrows
            infinite
            :fullscreen="true"
            class="bg-grey-3 shadow-1 rounded-borders"
          >
            <q-carousel-slide
              v-for="question in filterQuestions"
              :key="question.questionNo"
              :name="question.questionNo"
              class="column no-wrap flex-center"
            >
              <q-icon
                :name="iconName"
                size="95px"
                v-if="question.imageUrl == 'null'"
              />

              <div
                class="q-mt-md text-center text-h5 kh-battambang text-weight-bold"
                v-if="question.imageUrl == 'null'"
              >
                {{ question.question }}
              </div>
              <q-avatar
                rounded
                size="320px"
                font-size="82px"
                class="shadow-3"
                v-if="question.imageUrl != 'null'"
                ><q-img
                  :src="getPhoto(`img/${question.imageUrl}`)"
                  style="height: auto; max-width: 320px"
                  class="rounded-borders fit"
                  spinner-color="red"
                  fit="contain"
              /></q-avatar>
              <div
                class="q-mt-md text-center text-h5 kh-battambang text-primary"
              >
                « {{ getAnsString(question.questionNo, question.answer) }} »
              </div>
            </q-carousel-slide>

            <template v-slot:control>
              <q-carousel-control
                position="top-left"
                :offset="[18, 18]"
                class="text-white rounded-borders"
              >
                <q-btn
                  flat
                  round
                  icon="close"
                  color="black"
                  @click="handleCloseDialog"
                  ><q-tooltip
                    anchor="top middle"
                    self="bottom middle"
                    :offset="[10, 10]"
                    class="kh-battambang"
                    >បិទ</q-tooltip
                  ></q-btn
                >
              </q-carousel-control>
            </template>
          </q-carousel>
        </div>
      </div>
    </q-card>
  </q-dialog>
</template>

<script lang="ts" setup>
import { useDialogPluginComponent } from 'quasar';
import getPhoto from 'src/composables/GetPhotoFn';
import { questions } from 'src/composables/Questions';
import { onMounted, ref, watchEffect } from 'vue';

defineOptions({
  name: 'ShowLessonDialogComponent',
});

const { dialogRef, onDialogCancel } = useDialogPluginComponent();

const filterQuestions = ref();

const props = defineProps(['data']);

const slide = ref(props.data?.questionNo);

const iconName = ref();

function getAnsString(quesNo: number, ans: string) {
  const text = ref();
  let i = questions.filter((doc) => doc.questionNo == quesNo);
  i.forEach((it) => {
    if (ans === 'optionA') {
      text.value = it.optionA;
    } else if (ans === 'optionB') {
      text.value = it.optionB;
    } else if (ans === 'optionC') {
      text.value = it.optionC;
    }
  });
  return text.value;
}

function handleCloseDialog() {
  onDialogCancel();
}

onMounted(() => {
  filterQuestions.value = questions.filter(
    (it) => it.questionType === props.data?.questionType
  );
});

watchEffect(() => {
  if (props.data?.questionType == 'A') {
    iconName.value = 'traffic';
  } else if (props.data?.questionType == 'D') {
    iconName.value = 'directions_car';
  } else if (props.data?.questionType == 'E') {
    iconName.value = 'construction';
  }
});
</script>

<style lang="scss" scoped></style>
