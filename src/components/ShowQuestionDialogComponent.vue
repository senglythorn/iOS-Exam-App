<template>
  <q-dialog
    ref="dialogRef"
    backdrop-filter="blur(6px)"
    transition-duration="600"
    :maximized="true"
    ><q-card class="q-dialog-plugin my-card">
      <q-card-section class="row items-center q-pb-none">
        <q-btn flat round icon="close" color="black" @click="handleCloseDialog"
          ><q-tooltip
            anchor="top middle"
            self="bottom middle"
            :offset="[10, 10]"
            class="kh-battambang"
            >បិទ</q-tooltip
          ></q-btn
        >
        <div class="text-h4 kh-kohSantepheap q-ma-sm">
          តារាងសំណួរ និង ចម្លើយ
        </div>
      </q-card-section>

      <q-card-section>
        <q-markup-table
          :separator="separator"
          bordered
          class="my-sticky-header-table"
        >
          <thead class="kh-odorMeanChey">
            <tr>
              <th
                class="text-center"
                v-if="show == true"
                style="font-size: large"
              >
                រូបភាព
              </th>
              <th class="text-left" style="font-size: large">
                សំណួរជាភាសាខ្មែរ
              </th>
              <th class="text-left" style="font-size: large">
                ចម្លើយត្រឹមត្រូវជាភាសាខ្មែរ
              </th>
              <th class="text-left" style="font-size: large">
                ចម្លើយដែលបានជ្រើសរើសជាភាសាខ្មែរ
              </th>
              <th class="text-left" style="font-size: large">ចម្លើយ</th>
            </tr>
          </thead>

          <tbody class="kh-khmer">
            <tr v-for="(question, index) in filterQuestions" :key="index">
              <td v-if="question.imageUrl != 'null'">
                <q-avatar rounded size="200px" font-size="82px" class="shadow-3"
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
                      question.imageUrl != 'null'
                        ? getPhoto(`img/${question.imageUrl}`)
                        : getPhoto(`no-img.jpg`)
                    "
                /></q-avatar>
              </td>
              <td class="text-left" style="font-size: large">
                {{ question.question }}
              </td>
              <td class="text-left" style="font-size: large">
                {{
                  question.answer == 'optionA'
                    ? question.optionA
                    : question.answer == 'optionB'
                    ? question.optionB
                    : question.optionC
                }}
              </td>
              <td
                class="text-left"
                :class="
                  question.selectedAnswer != 'null'
                    ? question.selectedAnswer == question.answer
                      ? 'text-indigo'
                      : 'text-red'
                    : 'text-grey'
                "
                style="font-size: large"
              >
                {{
                  question.selectedAnswer != 'null'
                    ? question.selectedAnswer == 'optionA'
                      ? question.optionA
                      : question.selectedAnswer == 'optionB'
                      ? question.optionB
                      : question.optionC
                    : 'អ្នកមិនបានជ្រើសរើសចម្លើយ'
                }}
              </td>
              <td class="text-left" style="font-size: large">
                <q-icon
                  style="font-size: 4em"
                  :name="
                    question.selectedAnswer == question.answer
                      ? 'done_all'
                      : 'remove_done'
                  "
                  :class="
                    question.selectedAnswer == question.answer
                      ? 'text-indigo'
                      : 'text-red'
                  "
                />
              </td>
            </tr>
          </tbody>
        </q-markup-table>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>
<script lang="ts" setup>
import { useDialogPluginComponent } from 'quasar';
import { ref, watchEffect } from 'vue';
import { Question } from './models';
import getPhoto from 'src/composables/GetPhotoFn';

const props = defineProps<{
  examQuestions: Question[];
  questionType: string;
}>();

const { dialogRef, onDialogCancel } = useDialogPluginComponent();

const separator = ref();

const show = ref(false);

const filterQuestions = ref<Question[]>([]);

function handleCloseDialog() {
  onDialogCancel();
}

watchEffect(() => {
  filterQuestions.value = props.examQuestions.filter(
    (doc) => doc.questionType === props.questionType
  );
  filterQuestions.value.map((doc) => {
    if (doc.imageUrl != 'null') {
      show.value = true;
    }
  });
});
</script>

<style lang="sass">
.my-sticky-header-table
  /* height or max-height is important */
  height: 90vh

  .q-table__top,
  .q-table__bottom,
  thead tr:first-child th
    /* bg color is important for th; just specify one */
    background-color: #ffff

  thead tr th
    position: sticky
    z-index: 1
  thead tr:first-child th
    top: 0

  /* this is when the loading indicator appears */
  &.q-table--loading thead tr:last-child th
    /* height of all previous header rows */
    top: 48px

  /* prevent scrolling behind sticky top row on focus */
  tbody
    /* height of all previous header rows */
    scroll-margin-top: 48px
</style>
