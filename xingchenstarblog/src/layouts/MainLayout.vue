<template>
  <div class="main-layout">
    <Header />
    <main class="main-content">
      <div class="container">
        <div class="content-wrapper">
          <div class="content">
            <slot></slot>
          </div>
          <Sidebar />
        </div>
      </div>
    </main>
    <Footer />
    <ScrollTop />
  </div>
</template>

<script setup lang="ts">
import Header from './Header.vue';
import Footer from './Footer.vue';
import Sidebar from './Sidebar.vue';
import ScrollTop from '../components/common/ScrollTop.vue';
</script>

<style scoped>
.main-content {
  padding: 20px 0;
}

.content-wrapper {
  display: flex;
  gap: 30px;
  flex-wrap: wrap;
}

.content {
  flex: 1;
  min-width: 600px;
}

@media (max-width: 768px) {
  .content-wrapper {
    flex-direction: column;
  }
  
  .content {
    min-width: 100%;
  }
  
  .sidebar {
    max-width: 100%;
  }
}
</style>