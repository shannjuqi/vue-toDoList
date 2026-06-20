<template>
  <HomeView />
</template>

<script>
import HomeView from './views/HomeView.vue'

export default {
  name: 'App',
  components: {
    HomeView
  }
}
</script>

<style>
body {
  font-family: "苹方";
  background: #4a2a7a;
  margin: 0;
  min-height: 100vh;
  overflow-y: hidden;
}
</style>
