<template>
  <div class="q-pa-md items-start q-qutter-md">
    <q-card class="my-card"></q-card>
    <q-card-section class="text-h4 kh-suwannaphum text-weight-bold text-center">
      តារាងលេខកូដសម្រាប់ធ្វើតេស្ត
    </q-card-section>
  </div>

  <q-card>
    <q-table
      title=""
      :rows="props.students"
      :columns="columns"
      row-key="id"
      :filter="filter"
      :grid="gridViewBoolean"
      hide-bottom
      class="q-table-sm-text kh-battambang"
    >
      <template #body-cell-photoUrl="props">
        <q-td :props="props">
          <q-avatar size="55px" class="shadow-5"
            ><q-img :src="getPhoto(`photo/${props.row.photoUrl}`)" alt="photo"
          /></q-avatar>
        </q-td>
      </template>

      <template v-slot:top>
        <!---filter button---->
        <q-btn-toggle
          v-model="filter"
          push
          rounded
          glossy
          toggle-color="purple"
          :options="lisenseTypes"
        >
          <template v-slot:one>
            <div class="row items-center no-wrap">
              <div class="text-center text-h6 kh-preahVihear">ក - A</div>
              <q-icon right name="moped" />
            </div> </template
          ><template v-slot:two>
            <div class="row items-center no-wrap">
              <div class="text-center text-h6 kh-preahVihear">ខ - B</div>
              <q-icon right name="directions_car" />
            </div>
          </template>
        </q-btn-toggle>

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

      <template v-slot:item="props">
        <div class="row justify-center">
          <div class="q-pa-lg col-xs-12 col-sm-6 col-md-4">
            <q-card class="my-card">
              <q-img
                :src="getPhoto(`photo/${props.row.photoUrl}`)"
                alt="photo"
                key="mode"
                style="max-width: 180px; height: 250px"
              >
                <div class="absolute-bottom text-h6">
                  {{ props.row.testId }}
                </div>
              </q-img>

              <q-card-section>
                <q-list>
                  <q-item>
                    <q-item-section>
                      <q-item-label>{{ props.row.lisense }}</q-item-label>
                      <q-item-label caption lines="2"
                        >{{ props.row.nameInKhmer }} <br />
                        {{ props.row.nameInEnglish }}</q-item-label
                      >
                    </q-item-section>
                  </q-item>
                </q-list>
              </q-card-section>
            </q-card>
          </div>
        </div>
      </template> </q-table
    ><q-card-section></q-card-section
  ></q-card>
</template>
<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import { Student, LicenseType } from './models';
import { QTableProps } from 'quasar';
import useGridViewStyle from 'src/composables/UseGridViewStyle';
import getPhoto from 'src/composables/GetPhotoFn';

const columns = ref<QTableProps['columns']>([
  {
    name: 'photoUrl',
    align: 'center',
    label: 'រូបថត',
    field: 'photoUrl',
  },
  {
    name: 'testId',
    align: 'center',
    label: 'លេខសម្រាប់ធ្វើតេស្ត',
    field: 'testId',
    style: 'font-size:18px',
  },
  {
    name: 'nameInKhmer',
    align: 'center',
    label: 'ឈ្មោះជាខ្មែរ',
    field: 'nameInKhmer',
    style: 'font-size:20px',
  },
  {
    name: 'nameInEnglish',
    align: 'center',
    label: 'ឈ្មោះជាឡាតាំង',
    field: 'nameInEnglish',
    style: 'font-size:18px',
  },
  {
    name: 'lisense',
    align: 'center',
    label: 'ប្រភេទបណ្ណបើកបរ',
    field: 'lisense',
    style: 'font-size:18px',
  },
]);

interface Props {
  students?: Student[];
}

const props = withDefaults(defineProps<Props>(), {
  students: () => [],
});

const gridViewBoolean = ref();
const tabGridView = ref();

const lisenseTypes = ref<LicenseType[]>([
  { value: 'A', slot: 'one' },
  { value: 'B', slot: 'two' },
]);

const filter = ref('A');

function getIsGridView() {
  const { gridView } = useGridViewStyle(tabGridView.value);
  gridViewBoolean.value = gridView.value;
  localStorage.setItem('isGridView', gridViewBoolean.value);
}

function handleClickGridTab() {
  getIsGridView();
}

watchEffect(() => {
  tabGridView.value = localStorage.getItem('isGridView');
  getIsGridView();
});
</script>

<style>
.q-table-sm-text .q-table__top,
.q-table-sm-text thead th {
  font-size: 20px;
}
</style>
