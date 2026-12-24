<template>
  <q-dialog
    ref="dialogRef"
    backdrop-filter="blur(6px)"
    transition-duration="600"
    :maximized="true"
  >
    <q-card class="my-card bg-grey-9">
      <q-card-section>
        <q-toolbar class="text-white">
          <q-btn
            flat
            round
            icon="close"
            color="white"
            @click="handleCloseDialog"
            ><q-tooltip
              anchor="top middle"
              self="bottom middle"
              :offset="[10, 10]"
              class="kh-battambang"
              >បិទ</q-tooltip
            ></q-btn
          >
          <q-toolbar-title class="kh-preahVihear">{{
            props.data?.label
          }}</q-toolbar-title>
        </q-toolbar>
      </q-card-section>

      <q-separator />

      <q-card-section>
        <iframe
          :src="getPhoto(`doc/${props.data?.doc}`)"
          width="100%"
          height="800px"
          style="border: none"
        ></iframe>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>

<script lang="ts" setup>
import { useDialogPluginComponent } from 'quasar';
import getPhoto from 'src/composables/GetPhotoFn';

defineOptions({
  name: 'ShowRegulationDialogComponent',
});

const { dialogRef, onDialogCancel } = useDialogPluginComponent();

const props = defineProps(['data']);

function handleCloseDialog() {
  onDialogCancel();
}
</script>

<style lang="scss" scoped></style>
