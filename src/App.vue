<template>
  <component :is="layout">
      <router-view></router-view>
  </component>
  <GlobalNotification />
</template>

<script>
import GlobalNotification from './components/GlobalNotification.vue';

const default_layout = "default";
export default {
  components: {
    GlobalNotification
  },
  computed: {
    layout() {
      return (this.$route.meta.layout || default_layout) + "-layout";
    },
  },
};
</script>
<style>
</style>