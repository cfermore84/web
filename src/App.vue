<script setup lang="ts">
import { RouterView } from "vue-router";
import Footer from "@/components/Footer.vue";
</script>
<template>
  <div class="app-container">
    <main class="app-main">
      <RouterView />
    </main>

    <Footer />
  </div>
</template>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--color-surface);
  color: var(--color-text);
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
}
</style>
