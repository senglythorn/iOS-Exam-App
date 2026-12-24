<template>
  <div>
    <iframe
      :src="getPhoto(`doc/traffic-law.pdf`)"
      width="100%"
      height="800px"
      style="border: none"
    ></iframe>
  </div>
</template>

<script lang="ts" setup>
import getPhoto from 'src/composables/GetPhotoFn';
</script>

<style lang="scss" scoped></style>
