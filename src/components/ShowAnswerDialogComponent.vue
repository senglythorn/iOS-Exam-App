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
            infinite
            :fullscreen="true"
            class="bg-grey-3 shadow-1 rounded-borders"
            ><q-carousel-slide name="ans">
              <div class="justify-center">
                <div
                  class="q-mt-md text-center text-h4 kh-battambang text-weight-bold text-primary"
                  v-for="(d, index) in falseAnswer"
                  :key="index"
                >
                  ចម្លើយត្រឹមត្រូវ «
                  <span class="kh-moul text-h3">{{
                    d.answer == 'optionA'
                      ? 'ក'
                      : d.answer == 'optionB'
                      ? 'ខ'
                      : 'គ'
                  }}</span>
                  »
                </div>
              </div>

              <div class="row col-12 q-ma-lg text-body1">
                <div
                  class="kh-khmer text-h6"
                  v-for="(d, index) in falseAnswer"
                  :key="index"
                  v-html="d.question"
                ></div>
              </div>

              <div
                class="row col-12 text-body1 kh-khmer"
                v-for="(d, index) in falseAnswer"
                :key="index"
              >
                <div class="col-md-8">
                  <div class="row justify-start text-h6 q-ma-md">
                    <!----A---->
                    <div class="col-md-3 q-ma-sm">
                      <q-btn
                        label="ជ្រើសរើស(ក)"
                        style="max-width: 150px; font-size: 20px"
                        disable
                        :class="
                          d.selectedAnswer == 'optionA'
                            ? 'bg-red-5 text-white'
                            : ''
                        "
                      />
                    </div>
                    <div class="col-8 q-ma-md">ក- {{ d.optionA }}</div>

                    <!-----B------>
                    <div class="col-md-3 q-ma-sm">
                      <q-btn
                        label="ជ្រើសរើស(ខ)"
                        style="max-width: 150px; font-size: 20px"
                        disable
                        :class="
                          d.selectedAnswer == 'optionB'
                            ? 'bg-red-5 text-white'
                            : ''
                        "
                      />
                    </div>
                    <div class="col-8 q-ma-md">ខ- {{ d.optionB }}</div>

                    <!-----C------>
                    <div class="col-md-3 q-ma-sm">
                      <q-btn
                        label="ជ្រើសរើស(គ)"
                        style="max-width: 150px; font-size: 20px"
                        disable
                        :class="
                          d.selectedAnswer == 'optionC'
                            ? 'bg-red-5 text-white'
                            : ''
                        "
                      />
                    </div>
                    <div class="col-8 q-ma-md">គ- {{ d.optionC }}</div>
                  </div>
                </div>

                <!---img----->
                <div class="col-md-3">
                  <div class="row justify-end">
                    <q-avatar
                      rounded
                      size="200px"
                      font-size="82px"
                      class="shadow-3"
                      ><q-img
                        style="
                          height: auto;
                          max-width: 250px;
                          background-color: #eeeeee;
                        "
                        class="rounded-borders fit"
                        spinner-color="red"
                        fit="contain"
                        :src="
                          d.imageUrl != 'null'
                            ? getPhoto(`img/${d.imageUrl}`)
                            : getPhoto(`no-img.jpg`)
                        "
                    /></q-avatar>
                  </div>
                </div>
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
import { ref, watchEffect } from 'vue';
import { Question } from './models';
import { useDialogPluginComponent } from 'quasar';
import getPhoto from 'src/composables/GetPhotoFn';

defineOptions({
  name: 'ShowAnswerDialogComponent',
});

const { dialogRef, onDialogCancel } = useDialogPluginComponent();

const props = defineProps<{
  examQuestions: Question[];
  questionNo: number;
}>();

const slide = ref('ans');

const falseAnswer = ref<Question[]>([]);

function handleCloseDialog() {
  onDialogCancel();
}

watchEffect(() => {
  falseAnswer.value = props.examQuestions.filter(
    (doc) => doc.questionNo === props.questionNo
  );
});
</script>
