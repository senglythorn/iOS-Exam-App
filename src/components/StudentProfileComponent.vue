<template>
  <div class="row justify-center">
    <div class="col-md-2">
      <q-img
        :src="getPhoto(`photo/${props.student?.photoUrl}`)"
        key="mode"
        alt="photo"
        style="max-width: 180px; height: 250px"
        class="shadow-4 rounded-borders"
      />
    </div>
    <div class="col-md-4">
      <div class="row q-ma-sm">
        <div class="col-md-5 q-ma-sm kh-khmer">លេខសំរាប់ធ្វើតេស្ត</div>
        <div class="col-md-6">
          <q-input outlined v-model="form.testId" dense disable readonly />
        </div>
      </div>
      <div class="row q-ma-sm kh-khmer">
        <div class="col-md-5 q-ma-sm">ឈ្មោះជាភាសាខ្មែរ</div>
        <div class="col-md-6">
          <q-input outlined v-model="form.nameInKhmer" dense disable readonly />
        </div>
      </div>
      <div class="row q-ma-sm">
        <div class="col-md-5 q-ma-sm kh-khmer">ឈ្មោះជាឡាតាំង</div>
        <div class="col-md-6">
          <q-input
            outlined
            v-model="form.nameInEnglish"
            dense
            disable
            readonly
            class="uppercase"
          />
        </div>
      </div>
      <div class="row q-ma-sm">
        <div class="col-md-5 q-ma-sm kh-khmer">ប្រភេទបណ្ណបើកបរ</div>
        <div class="col-md-6">
          <q-input outlined v-model="form.lisense" dense disable readonly />
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="row q-ma-sm">
        <div class="col-md-5 q-ma-sm kh-khmer">ម៉ោងចាប់ផ្តើម</div>
        <div class="col-md-6">
          <q-input outlined v-model="form.startTime" dense disable readonly />
        </div>
      </div>
      <div class="row q-ma-sm">
        <div class="col-md-5 q-ma-sm kh-khmer">ម៉ោងបញ្ចប់</div>
        <div class="col-md-6">
          <q-input outlined v-model="form.finishTime" dense disable readonly />
        </div>
      </div>
      <div class="row q-ma-sm">
        <div class="col-md-5 q-ma-sm kh-khmer">ម៉ោងនៅសល់</div>
        <div class="col-md-6">
          <q-input
            outlined
            dense
            disable
            readonly
            v-model="form.remainingTime"
            input-class="text-weight-bold text-deep-orange"
          />
        </div>
      </div>
      <div class="float-right q-ma-lg">
        <q-btn
          v-if="updateExamStatue != 'finished'"
          class="kh-khmer font-size"
          color="red"
          icon-right="done"
          label="បញ្ចប់"
          @click="handleFinishExam('finished')"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import moment from 'moment';
import { Dialog, Loading, Notify } from 'quasar';
import getPhoto from 'src/composables/GetPhotoFn';
import { onMounted, ref, watchEffect } from 'vue';

const props = defineProps(['student', 'examStatus']);

const emit = defineEmits(['emitExamStatue']);

const examDuration = ref(0);

const examMinute = ref(0);

const myInterval = ref();

const updateExamStatue = ref();

const currentTime = ref(moment(new Date(), 'YYYY/MM/DD').format('LT'));

const form = ref({
  testId: props.student?.testId,
  nameInKhmer: props.student?.nameInKhmer,
  nameInEnglish: props.student?.nameInEnglish,
  lisense: props.student.lisense,
  startTime: currentTime.value,
  finishTime: '',
  remainingTime: '',
});

function countDown() {
  const minutes = Math.floor(examMinute.value / 60);
  const seconds = examMinute.value % 60;
  form.value.remainingTime = `${minutes}:${
    seconds < 10 ? '0' + seconds : seconds
  }`;
  examMinute.value--;
  if (examMinute.value == 0) {
    form.value.remainingTime = '00:00';
    Loading.show({
      message: '',
      spinnerColor: 'light-blue-14',
    });

    setTimeout(() => {
      Loading.hide();
      updateExamStatue.value = 'finished';
      emit('emitExamStatue', 'finished');
      clearInterval(myInterval.value);
    }, 1000);
  }
}

function handleFinishExam(data: string) {
  if (props.examStatus == 'before') {
    Notify.create({
      message: 'សូមចុចចាប់ផ្តើមការប្រឡងជាមុនសិន!',
      caption:
        'ត្រូវប្រុងប្រយ័ត្នពេលប្រឡងពិតប្រាកដ មិនត្រូវចុចបញ្ចប់ មុននឹងធ្វើការចុច (ចាប់ផ្តើមការប្រឡង) ឡើយ!',
      position: 'top',
      type: 'warning',
      classes: 'kh-khmer',
    });
  } else {
    Dialog.create({
      title: 'បញ្ជាក់',
      message: 'តើអ្នកពិតជាចង់បញ្ចប់ការប្រឡងមែនឬ?',
      persistent: true,
      class: 'kh-khmer text-h5',
      style: 'width:800px',
      ok: { label: 'បញ្ចប់', color: 'primary' },
      cancel: { label: 'បដិសេធ', color: 'white', class: 'text-black' },
    }).onOk(() => {
      Loading.show({
        message: '',
        spinnerColor: 'light-blue-14',
      });
      setTimeout(() => {
        Loading.hide();
        updateExamStatue.value = data;
        emit('emitExamStatue', data);
        clearInterval(myInterval.value);
      }, 1000);
    });
  }
}

onMounted(() => {
  if (props.student?.lisense == 'A') {
    examDuration.value = 35; //minute
    examMinute.value = examDuration.value * 60;
  } else if (props.student?.lisense == 'B') {
    examDuration.value = 40;
    examMinute.value = examDuration.value * 60;
  } else {
    examDuration.value = 45;
    examMinute.value = examDuration.value * 60;
  }

  form.value.remainingTime = `${examDuration.value}:00`;
  form.value.finishTime = moment(new Date(), 'YYYY/MM/DD')
    .add(examDuration.value, 'minutes')
    .format('LT');
});

watchEffect(() => {
  if (props.examStatus == 'started') {
    myInterval.value = setInterval(countDown, 1000);
  }
});
</script>

<style lang="scss" scoped></style>
