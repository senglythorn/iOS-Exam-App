<template>
  <div class="q-pa-md">
    <q-card flat>
      <q-card-section
        class="text-h4 kh-suwannaphum text-weight-bold text-center"
      >
        <div :class="$q.screen.gt.sm ? 'q-ma-md' : 'text-subtitle1'">
          សូមស្វាគមន៍មកកាន់កម្មវិធីប្រឡងសាកល្បងទ្រឹស្តីបណ្ណបើកបរ
        </div>
        <div :class="$q.screen.gt.sm ? 'q-ma-md' : 'text-subtitle1'">
          លោកអ្នកត្រូវតែសិក្សាទ្រឹស្តីនៃការបើកបរជាមុនសិន
        </div>
      </q-card-section>
    </q-card>

    <div class="row justify-center q-gutter-lg kantumruy-pro">
      <q-card
        class="my-card hoverable-card cursor-pointer rounded-borders shadow-5"
        :style="$q.screen.gt.sm ? 'width:200px' : 'width:170px;height:160px'"
        flat
        bordered
        v-for="questionType in filterQuestionTypes"
        :key="questionType"
        @click="$router.push({ path: questionType.path })"
      >
        <q-img
          :src="getPhoto(questionType.img)"
          :style="$q.screen.gt.sm ? 'height: 300px' : 'height:120px'"
          alt="Roblox"
          spinner-color="white"
        />

        <q-card-section class="bg-transparent q-pa-sm kh-battambang">
          <div :class="$q.screen.gt.sm ? 'text-h5' : 'text-subtitle1'">
            {{ questionType.name }}
          </div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { questionTypes } from 'src/composables/QuestionTypes';
import { onMounted, ref } from 'vue';
import getPhoto from 'src/composables/GetPhotoFn';

const filterQuestionTypes = ref();

onMounted(() => {
  filterQuestionTypes.value = questionTypes.filter((it) => it.status == true);
});
</script>

<style lang="scss" scoped></style>
