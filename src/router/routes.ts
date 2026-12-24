import { RouteRecordRaw } from 'vue-router';

//const student = ref(localStorage.getItem('studentInfo'));

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'root',
    component: () => import('pages/IndexPage.vue'),
  },
  {
    path: '/lesson',
    name: 'lesson',
    component: () => import('pages/LessonPage.vue'),
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('pages/LoginPage.vue'),
    meta: { drawer: false },
  },
  {
    path: '/examination/:id',
    name: 'examination',
    component: () => import('pages/ExaminationPage.vue'),
    meta: { drawer: false, student: true },
  },
  {
    path: '/aboutUs',
    name: 'aboutUs',
    component: () => import('pages/AboutUsPage.vue'),
  },
  {
    path: '/helpPage',
    name: 'helpPage',
    component: () => import('pages/HelpPage.vue'),
  },
  {
    path: '/feedBack',
    name: 'feedBack',
    component: () => import('pages/FeedBackPage.vue'),
  },
  {
    path: '/regulation',
    name: 'regulation',
    component: () => import('pages/RegulationPage.vue'),
  },
  {
    path: '/roadTrafficLaw',
    name: 'roadTrafficLaw',
    meta: { name: 'ច្បាប់ចរាចរណ៍ផ្លូវគោក', show: true },

    component: () => import('components/lesson/RoadTrafficLaw.vue'),
  },
  {
    path: '/trafficSigns',
    name: 'trafficSigns',
    meta: { name: 'ផ្លាកសញ្ញាចរាចរណ៍', show: true },

    component: () => import('components/lesson/TrafficSigns.vue'),
  },
  {
    path: '/priorityRights',
    name: 'priorityRights',
    meta: { name: 'សិទ្ធិអាទិភាព', show: true },

    component: () => import('components/lesson/PriorityRights.vue'),
  },
  {
    path: '/drivingSkills',
    name: 'drivingSkills',
    meta: { name: 'ជំនាញបើកបរ', show: true },

    component: () => import('components/lesson/DrivingSkills.vue'),
  },
  {
    path: '/vehicleInspection',
    name: 'vehicleInspection',
    meta: { name: 'បច្ចេកទេសយានយន្ត', show: true },

    component: () => import('components/lesson/VehicleInspection.vue'),
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    name: 'error',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
