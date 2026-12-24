<template>
  <q-layout view="hHh Lpr lff">
    <q-header elevated>
      <q-toolbar class="GPL__toolbar" style="height: 60px">
        <q-btn
          v-if="$route.meta.drawer == false && !$route.meta.student"
          dense
          flat
          round
          icon="menu"
          @click="toggleLeftDrawer"
        />
        <q-btn
          v-if="$route.meta.show == true"
          flat
          dense
          size="lg"
          icon="keyboard_backspace"
          class="q-mx-md"
          @click="$router.back()"
        />

        <q-toolbar-title
          shrink
          class="row items-center no-wrap kh-moul"
          v-if="$route.meta.name"
        >
          <span class="q-ml-sm">{{ $route.meta.name }}</span>
        </q-toolbar-title>

        <q-toolbar-title v-if="$route.meta.show != true">
          <q-img :src="logoImg" style="max-width: 35px; height: 45px" />{{
            logoName
          }}
        </q-toolbar-title>

        <q-toolbar-title
          class="text-right text-h6 text-weight-bold kh-hanuman"
          v-if="$route.meta.student == false"
        >
          {{ headerToolbarTittle }}
        </q-toolbar-title>

        <q-btn-group
          outline
          @mouseover="miniState = true"
          v-if="$route.meta.student == true"
        >
          <q-btn text-color="white">
            <q-avatar>
              <q-img :src="getPhoto(`photo/${student?.photoUrl}`)" />
            </q-avatar>

            <div class="q-ma-sm uppercase kh-khmer">
              {{ student?.nameInKhmer }}
            </div>
            <q-icon name="expand_more" />
            <q-menu
              fit
              transition-show="flip-right"
              transition-hide="flip-left"
              @mouseleave="miniState = false"
              v-model="miniState"
            >
              <q-list>
                <q-item clickable v-close-popup @click="onLogout">
                  <q-item-section avatar>
                    <q-icon color="positive" name="logout" />
                  </q-item-section>
                  <q-item-section class="kh-khmer">ចាកចេញ </q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </q-btn-group>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-if="$route.meta.show != true"
      v-model="drawer"
      show-if-above
      :width="230"
      :breakpoint="500"
      bordered
      :class="$q.dark.isActive ? 'bg-grey-9' : 'bg-grey-3'"
    >
      <q-scroll-area class="fit">
        <q-list>
          <template v-for="(menuItem, index) in menuList" :key="index">
            <q-item clickable v-ripple :to="{ name: menuItem.link }">
              <q-item-section avatar>
                <q-icon :name="menuItem.icon" />
              </q-item-section>
              <q-item-section class="kh-siemReap text-weight-bold">
                {{ menuItem.label }}
              </q-item-section>
            </q-item>
            <q-separator :key="'sep' + index" v-if="menuItem.separator" />
          </template>
        </q-list>
      </q-scroll-area>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue';
import logoImg from 'src/assets/AppIcon.png';
import { useRoute, useRouter } from 'vue-router';
import { Loading } from 'quasar';
import getPhoto from 'src/composables/GetPhotoFn';

defineOptions({
  name: 'MainLayout',
});

const menuList = [
  {
    icon: 'table_view',
    label: 'តារាងលេខកូដ',
    link: 'root',
    separator: false,
  },
  {
    icon: 'menu_book',
    label: 'ទ្រឹស្តីការបើកបរ',
    link: 'lesson',
    separator: true,
  },
  {
    icon: 'assignment_add',
    label: 'ប្រឡងសាកល្បង',
    link: 'login',
    separator: true,
  },

  {
    icon: 'feedback',
    label: 'ផ្តល់មតិ',
    link: 'feedBack',
    separator: false,
  },

  ///For School
  {
    icon: 'currency_exchange',
    label: 'ឧបត្ថម',
    link: 'helpPage',
    separator: false,
  },

  ///For School

  /* {
    icon: 'info',

    label: 'អំពីយើង',
    link: 'aboutUs',
    separator: false,
  }, */
  {
    icon: 'library_books',
    label: 'ច្បាប់ និងលិខិតបទដ្ឋាន',
    link: 'regulation',
    separator: false,
  },
];

const drawer = ref(true);

const miniState = ref(false);

const student = ref();

const $route = useRoute();
const $router = useRouter();

const headerToolbarTittle = ref('ប្រឡងទ្រឹស្តីបណ្ណបើកបរ');
const logoName = ref('LT Coding </>');

function toggleLeftDrawer() {
  drawer.value = !drawer.value;
}

function onLogout() {
  Loading.show({
    message: '',
    spinnerColor: 'light-blue-14',
  });
  student.value = '';
  $router.push({ name: 'login' });
  setTimeout(() => {
    localStorage.removeItem('student');
    location.reload();
    Loading.hide();
  }, 200);
}

watchEffect(() => {
  const studentInfo = localStorage.getItem('student');
  student.value = studentInfo ? JSON.parse(studentInfo) : '';

  miniState.value = false;

  if (!localStorage.getItem('isGridView')) {
    localStorage.setItem('isGridView', 'false');
  }
  if (!localStorage.getItem('isGridViewLesson')) {
    localStorage.setItem('isGridViewLesson', 'false');
  }

  if ($route.meta.drawer == false) {
    drawer.value = false;
  } else {
    drawer.value = true;
  }
});
</script>

<style lang="sass">
.GPL

  &__toolbar
    height: 80px
    .q-toolbar__title
      padding: 10px


  &__toolbar-input
    width: 35%

  &__drawer-item
    line-height: 24px
    border-radius: 0 24px 24px 0
    margin-right: 12px

    .q-item__section--avatar
      padding-left: 12px
      .q-icon
        color: #5f6368

    .q-item__label:not(.q-item__label--caption)
      color: #3c4043
      letter-spacing: .01785714em
      font-size: .875rem
      font-weight: 500
      line-height: 1.25rem

    &--storage
      border-radius: 0
      margin-right: 0
      padding-top: 24px
      padding-bottom: 24px

  &__side-btn
    &__label
      font-size: 16px
      line-height: 28px
      letter-spacing: .01785714em
      font-weight: 500

  @media (min-width: 1024px)
    &__page-container
      padding-left: 0px
</style>
