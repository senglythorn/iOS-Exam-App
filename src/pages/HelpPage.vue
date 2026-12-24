<template>
  <div class="row q-col-gutter-xl text-h6 justify-center items-center q-ma-md">
    <div class="col-6 text-h4">
      <div class="row">
        <div class="kh-suwannaphum text-weight-bold">ឧបត្ថមដល់ក្រុមការងារ</div>
        <div class="q-ma-lg kh-suwannaphum">
          <q-list>
            <q-item>
              <q-item-section>
                <q-item-label>ធនាគារអេសុីលីដា </q-item-label>
                <q-item-label class="text-h5 q-pa-md"
                  >គណនីឈ្មោះ SENG LYTHORN</q-item-label
                >
                <q-item-label class="text-h5 q-pa-md"
                  >គណនីលេខ 092 708 881</q-item-label
                >
              </q-item-section>

              <q-item-section side top>
                <q-icon name="assured_workload" color="amber" size="60px" />
              </q-item-section>
            </q-item>

            <q-separator spaced inset color="indigo" />

            <q-item>
              <q-item-section>
                <q-item-label>QR Code </q-item-label>
                <q-item-label class="text-h5 q-pa-xl">
                  <q-img
                    :src="getPhoto(`bankQrCode.jpg`)"
                    style="max-width: 200px; height: 290px"
                    class="shadow-4 rounded-borders hoverable-card cursor-pointer"
                    @click="handleShowQrCode"
                  >
                  </q-img>
                </q-item-label>
              </q-item-section>

              <q-item-section side top>
                <q-icon name="qr_code_2" color="amber" size="60px" />
              </q-item-section> </q-item
          ></q-list>
        </div>
      </div>
    </div>
    <div class="col-6">
      <q-img
        :src="getPhoto(`sponser.png`)"
        style="max-width: 550px; height: 550px"
        class="fade-in-up-loop fadeInUp"
      >
      </q-img>
    </div>
  </div>

  <q-dialog v-model="showQrCode" backdrop-filter="blur(6px)">
    <q-card class="my-card">
      <q-card-section class="row justify-center">
        <q-img
          :src="getPhoto(`bankQrCode.jpg`)"
          style="max-width: 500px; height: 720px"
          class="shadow-4 rounded-borders"
        />
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts" setup>
import getPhoto from 'src/composables/GetPhotoFn';
import { ref } from 'vue';

const showQrCode = ref(false);

function handleShowQrCode() {
  showQrCode.value = true;
}
</script>

<style lang="scss" scoped>
.my-card {
  width: 100%;
  max-width: 540px;
}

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
