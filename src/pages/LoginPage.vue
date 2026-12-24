<template>
  <page class="row justify-center items-center q-ma-xl">
    <div class="column">
      <div class="kh-khmer text-center q-ma-xs text-h4">
        សូមបញ្ចូលលេខសំរាប់ធ្វើតេស្តដែលនៅលើបណ្ណរបស់អ្នក
      </div>
      <div class="text-center q-ma-xs text-h5">
        Please input the "Test ID" from your application form
      </div>

      <div class="row justify-center items-center q-ma-md">
        <q-form @submit.prevent="onLogin()">
          <div class="col-12 q-pb-md kh-khmer">
            <q-input
              v-model="numberCode"
              type="number"
              placeholder="បញ្ជូលលេខសម្ងាត់/Test ID"
              input-style="font-size:18px; text-align:center;font-weight: bold"
              outlined
            />
          </div>
          <div class="row col-12">
            <span
              v-for="(number, index) in numberValues.slice(0, 3)"
              :key="index"
            >
              <div class="col-4">
                <q-btn
                  size="35px"
                  class="q-px-xl q-py-xs"
                  :label="number.value"
                  @click="handleNumber(number.value)"
                />
              </div>
            </span>
          </div>
          <div class="row col-12">
            <span
              v-for="(number, index) in numberValues.slice(3, 6)"
              :key="index"
            >
              <div class="col-4">
                <q-btn
                  size="35px"
                  class="q-px-xl q-py-xs"
                  :label="number.value"
                  @click="handleNumber(number.value)"
                />
              </div>
            </span>
          </div>
          <div class="row col-12">
            <span
              v-for="(number, index) in numberValues.slice(6, 9)"
              :key="index"
            >
              <div class="col-4">
                <q-btn
                  size="35px"
                  class="q-px-xl q-py-xs"
                  :label="number.value"
                  @click="handleNumber(number.value)"
                />
              </div>
            </span>
          </div>
          <div class="row col-12">
            <div class="col-4">
              <q-btn
                stack
                size="20px"
                no-caps
                style="width: 100%; height: 100%"
                @click="handleClear"
              >
                <span class="kh-khmer text-weight-bold">សំអាត</span>Clear</q-btn
              >
            </div>
            <div class="col-4">
              <q-btn
                size="35px"
                no-caps
                label="0"
                style="width: 100%; height: 100%"
                @click="handleNumber(0)"
              />
            </div>
            <div class="col-4">
              <q-btn
                stack
                size="18px"
                color="light-blue-14"
                style="width: 100%; height: 100%"
                no-caps
                type="submit"
                ><span class="kh-khmer text-weight-bold">ចូលកម្មវិធី</span>Login
              </q-btn>
            </div>
          </div>
        </q-form>
      </div>
    </div>
  </page>
</template>

<script lang="ts" setup>
import { Loading, Notify } from 'quasar';
import { NumberData, Student } from 'src/components/models';
import { numberInfo } from 'src/composables/NumberData';
import { studentInfo } from 'src/composables/Student';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const numberValues = ref<NumberData[]>(numberInfo);

const students = ref<Student[]>(studentInfo);

const numberCode = ref();

const $router = useRouter();

function handleNumber(data: number) {
  let old = numberCode.value;
  numberCode.value == null
    ? (numberCode.value = data)
    : (numberCode.value = old + '' + data);
}

function handleClear() {
  numberCode.value = null;
}

function onLogin() {
  Loading.show({
    message: '',
    spinnerColor: 'light-blue-14',
  });

  let findStudent = students.value.find(
    (num) => num.testId == numberCode.value
  );

  if (findStudent != null) {
    setTimeout(async () => {
      localStorage.setItem('student', JSON.stringify(findStudent));

      let id = findStudent.testId;

      Notify.create({
        message: 'លេខធ្វើតេស្តត្រឹមត្រូវ !',
        position: 'top',
        type: 'positive',
        classes: 'kh-khmer',
      });

      $router.push({ name: 'examination', params: { id: id } });

      setTimeout(() => {
        //location.reload();
        Loading.hide();
      }, 1000);
    }, 800);
  } else {
    setTimeout(async () => {
      Loading.hide();
      Notify.create({
        message: 'មិនមានលេខធ្វើតេស្ត ឬលេខធ្វើតេស្តមិនត្រឹមត្រូវ !',
        position: 'top',
        type: 'negative',
        classes: 'kh-khmer',
      });
      handleClear();
    }, 1000);
  }
}
</script>

<style lang="scss" scoped></style>
