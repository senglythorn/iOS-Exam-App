<template>
  <q-table
    title=""
    :rows="props.questions"
    :columns="props.columns"
    row-key="id"
    :grid="gridViewBoolean"
    class="kh-battambang my-sticky-dynamic"
    hide-bottom
    virtual-scroll
    :rows-per-page-options="[0]"
  >
    <template #body-cell-no="props">
      <q-td :props="props">{{ props.rowIndex + 1 }} </q-td>
    </template>
    <template #body-cell-imageUrl="props">
      <q-td :props="props" v-if="props.row.imageUrl != 'null'">
        <q-avatar rounded size="200px" font-size="82px" class="shadow-3"
          ><q-img
            :src="getPhoto(`img/${props.row.imageUrl}`)"
            style="height: auto; max-width: 250px"
            class="rounded-borders fit"
            spinner-color="red"
            fit="contain"
        /></q-avatar>
      </q-td>
    </template>
    <template #body-cell-answerString="props">
      <q-td :props="props" class="text-grey-7"
        >{{ getAnsString(props.row.questionNo, props.row.answer) }}
      </q-td>
    </template>

    <template #body-cell-action="props">
      <q-td :props="props">
        <q-btn
          flat
          round
          color="primary"
          icon="visibility"
          @click="handleShowLesson(props.row)"
        />
      </q-td>
    </template>

    <template v-slot:item="props">
      <div class="q-pa-lg col-xs-12 col-sm-6 col-md-4">
        <q-card flat bordered>
          <q-card-section class="text-center">
            <q-avatar
              v-if="props.row.imageUrl != 'null'"
              rounded
              size="300px"
              font-size="82px"
            >
              <q-img
                :src="getPhoto(`img/${props.row.imageUrl}`)"
                alt="photo"
                class="rounded-borders fit"
                fit="contain"
                key="mode"
                style="max-width: 250px; height: auto"
            /></q-avatar>
          </q-card-section>
          <q-card-section
            class="text-letf text-h6 text-weight-bold"
            v-if="props.row.imageUrl == 'null'"
          >
            {{ props.row.question }}
          </q-card-section>

          <q-separator />
          <q-card-section class="flex flex-center text-h6 text-grey-7">
            « {{ getAnsString(props.row.questionNo, props.row.answer) }} »
          </q-card-section>
          <q-card-actions align="right"
            ><q-btn
              flat
              round
              color="primary"
              icon="visibility"
              @click="handleShowLesson(props.row)"
              ><q-tooltip
                anchor="top middle"
                self="bottom middle"
                :offset="[10, 10]"
                class="kh-battambang"
                >បង្ហាញ</q-tooltip
              ></q-btn
            ></q-card-actions
          >
        </q-card>
      </div>
    </template>

    <template v-slot:top>
      <q-space />

      <!----view style---->
      <q-tabs
        v-model="tabGridView"
        indicator-color="transparent"
        active-color="grey-6"
      >
        <q-tab name="false" icon="view_list" @click="handleClickGridTab" />
        <q-tab name="true" icon="dataset" @click="handleClickGridTab" />
      </q-tabs>
    </template>
  </q-table>
</template>

<script lang="ts" setup>
import { ref, watchEffect } from 'vue';
import { Question } from './models';
import { Dialog, QTableProps } from 'quasar';
import getPhoto from 'src/composables/GetPhotoFn';
import useGridViewStyle from 'src/composables/UseGridViewStyle';
import ShowLessonDialogComponent from './ShowLessonDialogComponent.vue';

defineOptions({
  name: 'LessonComponent',
});

interface Props {
  questions?: Question[];
  columns?: QTableProps['columns'];
}

const props = withDefaults(defineProps<Props>(), {
  questions: () => [],
  columns: () => [],
});

const gridViewBoolean = ref();
const tabGridView = ref();

function getAnsString(quesNo: number, ans: string) {
  const text = ref();
  let i = props.questions.filter((doc) => doc.questionNo == quesNo);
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

function getIsGridView() {
  const { gridView } = useGridViewStyle(tabGridView.value);
  gridViewBoolean.value = gridView.value;
  localStorage.setItem('isGridViewLesson', gridViewBoolean.value);
}

function handleClickGridTab() {
  getIsGridView();
}

function handleShowLesson(data: string[]) {
  Dialog.create({
    component: ShowLessonDialogComponent,
    componentProps: { data: data },
  });
}

watchEffect(() => {
  tabGridView.value = localStorage.getItem('isGridViewLesson');
  getIsGridView();
});
</script>

<style lang="sass">
.my-sticky-dynamic
  /* height or max-height is important */
  height: 92vh

  .q-table__top,
  .q-table__bottom,
  thead tr:first-child th /* bg color is important for th; just specify one */
    background-color: #1b91e0ff
    font-size:20px



  thead tr th
    position: sticky
    z-index: 1
  /* this will be the loading indicator */
  thead tr:last-child th
    /* height of all previous header rows */
    top: 48px
  thead tr:first-child th
    top: 0

  /* prevent scrolling behind sticky top row on focus */
  tbody
    /* height of all previous header rows */
    scroll-margin-top: 48px
</style>
