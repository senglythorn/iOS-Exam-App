<template>
  <div class="q-pa-md">
    <q-card flat>
      <q-card-section
        class="text-h4 kh-suwannaphum text-weight-bold text-center"
      >
        <div :class="$q.screen.gt.sm ? 'q-ma-md' : 'text-subtitle1'">
          ច្បាប់ និងលិខិតបទដ្ឋាន
        </div>
      </q-card-section>
    </q-card>

    <div class="row justify-center q-gutter-lg kantumruy-pro">
      <q-card
        class="my-card hoverable-card cursor-pointer"
        v-for="(regulationList, index) in regulationLists"
        :key="index"
        @click="handleShowRegulation(regulationList)"
      >
        <q-img :src="getPhoto(`doc/img/${regulationList.img}`)"> </q-img>
        <q-card-section>
          <div class="text-center kh-battambang" style="font-size: 22px">
            {{ regulationList.label }}
          </div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { Dialog } from 'quasar';
import ShowRegulationDialogComponent from 'src/components/ShowRegulationDialogComponent.vue';
import getPhoto from 'src/composables/GetPhotoFn';

const regulationLists = [
  {
    label: 'ច្បាប់ចរាចរណ៍ផ្លូវគោក',
    img: 'traffic-law.png',
    doc: 'traffic-law.pdf',
  },
  {
    label: 'ច្បាប់ផ្លូវថ្នល់',
    img: 'road-law.png',
    doc: 'road-law.pdf',
  },
  {
    label: 'សញ្ញាចរាចរណ៍',
    img: 'road-sign.png',
    doc: 'road-sign.pdf',
  },
  {
    label: 'ការកំណត់ល្បឿន',
    img: 'speed-limit.png',
    doc: 'speed-limit.pdf',
  },
  {
    label: 'ការផាកពិន័យ',
    img: 'penalty.png',
    doc: 'penalty.pdf',
  },
  {
    label: 'គ្រប់គ្រងការកែច្នៃ',
    img: 'truck-modification.png',
    doc: 'truck-modification.pdf',
  },
  {
    label: 'ត្រួតពិនិត្យលក្ខណៈបច្ចេកទេស',
    img: 'tech.-inspection.png',
    doc: 'tech.-inspection.pdf',
  },
  {
    label: 'ការដឹកលើសទម្ងន់',
    img: 'loading-weight.png',
    doc: 'loading-weight.pdf',
  },
];

function handleShowRegulation(data: object) {
  Dialog.create({
    component: ShowRegulationDialogComponent,
    componentProps: { data: data },
  });
}
</script>

<style lang="sass" scoped>
.my-card
  width: 100%
  max-width: 185px
</style>
