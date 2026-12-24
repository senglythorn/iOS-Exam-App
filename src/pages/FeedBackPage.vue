<template>
  <div class="row q-col-gutter-xl text-h6 justify-center items-center q-ma-md">
    <div class="col-6 text-h4">
      <div class="row">
        <div class="kh-suwannaphum text-weight-bold">
          សូមផ្តល់មតិយោបល់តាមរយៈ
        </div>
        <div class="q-ma-lg kh-suwannaphum">
          <q-list>
            <q-item>
              <q-item-section>
                <q-item-label>ទូរស័ព្ទលេខ</q-item-label>
                <q-item-label class="text-h5 q-pa-xl"
                  >087 539 789 / 092 708 881</q-item-label
                >
              </q-item-section>

              <q-item-section side top>
                <q-icon name="phone" color="deep-orange" size="60px" />
              </q-item-section>
            </q-item>

            <q-separator spaced inset color="indigo" />

            <q-item>
              <q-item-section>
                <q-item-label>តេឡេក្រាម </q-item-label>
                <q-item-label class="text-h5 q-pa-xl"
                  ><a :href="telegramLink" target="_blank">
                    <q-img
                      :src="getPhoto(`telegramQr.png`)"
                      style="max-width: 240px; height: 300px"
                      class="shadow-4 rounded-borders hoverable-card cursor-pointer"
                    >
                    </q-img> </a
                ></q-item-label>
              </q-item-section>

              <q-item-section side top>
                <q-icon name="telegram" color="deep-orange" size="60px" />
              </q-item-section> </q-item
          ></q-list>
        </div>
      </div>
    </div>
    <div class="col-6">
      <q-img
        :src="getPhoto(`feedBack.jpg`)"
        style="max-width: 550px; height: 550px"
        class="fade-in-up-loop fadeInUp"
      >
      </q-img>
    </div>
  </div>
</template>

<script lang="ts" setup>
import getPhoto from 'src/composables/GetPhotoFn';
import { ref } from 'vue';

const telegramLink = ref('https://t.me/ltcoding');

//const logoName = ref('LT Coding </>');
</script>

<style lang="scss" scoped>
.fade-in-up-loop {
  animation: 4s infinite;
  animation-delay: 0.3s;
}

.fadeInUp {
  animation-name: fadeInUp;
}

@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translate3d(0, 10%, 0);
  }
  100% {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
</style>
