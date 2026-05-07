<template>
  <div class="page-container">
    <header class="page-header">
      <h1 class="page-title">技术探索</h1>
      <p class="page-desc">代码片段、底层原理与前沿技术的深度解析</p>
    </header>

    <div class="big-card-grid" v-loading="loading">
      <SeriesCard
        v-for="series in list"
        :key="series.id"
        :data="series"
      />
    </div>

    <div v-if="!loading && list.length === 0" class="empty-hint">暂无专栏</div>

    <Pagination
      v-if="totalPages > 1"
      :current-page="page"
      :total-pages="totalPages"
      @page-change="handlePageChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import SeriesCard from '@/components/common/SeriesCard.vue';
import type { SeriesData } from '@/components/common/SeriesCard.vue';
import Pagination from '@/components/common/Pagination.vue';
import { getPublicSeriesList } from '@/api/public';

const CATEGORY = 2; // 技术探索
const PAGE_SIZE = 4;

const list = ref<SeriesData[]>([]);
const total = ref(0);
const page = ref(1);
const loading = ref(false);

const totalPages = computed(() => Math.ceil(total.value / PAGE_SIZE));

onMounted(() => fetchData());

async function fetchData() {
  loading.value = true;
  try {
    const data: any = await getPublicSeriesList({ page: page.value, page_size: PAGE_SIZE, category: CATEGORY });
    list.value = data.list || [];
    total.value = data.total || 0;
  } catch {
    ElMessage.error('获取专栏列表失败');
  } finally {
    loading.value = false;
  }
}

function handlePageChange(newPage: number) {
  page.value = newPage;
  fetchData();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
</script>

<style scoped>
.page-container { max-width: 1000px; margin: 0 auto; padding: 40px 20px; }
.page-header { text-align: center; margin-bottom: 40px; }
.page-title { font-size: 32px; color: var(--text-h); margin-bottom: 10px; }
.page-desc { color: var(--text); }

.big-card-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
  margin-bottom: 40px;
}

.empty-hint { text-align: center; color: var(--text-secondary); font-size: 16px; padding: 60px 0; }

@media (max-width: 768px) {
  .big-card-grid { grid-template-columns: 1fr; }
}
</style>
