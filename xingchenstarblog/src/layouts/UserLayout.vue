<template>
  <div class="main-layout">
    <Header />
      <main class="main-content">
      <router-view :key="$route.fullPath"></router-view>
    </main>
    <Footer />
    <ScrollTop />
    </div>
</template>

<script setup lang="ts">
import Header from '@/components/layout/Header.vue';
import Footer from '@/components/layout/Footer.vue';
import { ref } from 'vue';

const isCollapsed = ref(false); // 控制侧边栏是否收起
</script>

<style scoped>
.main-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* 确保最小高度撑满屏幕，Footer 才能沉底 */
}

.main-content {
  flex: 1; /* 自动占据中间所有剩余空间 */
  width: 100%;
}
</style>