<template>
  <div class="series-card" @click="handleClick">
    <div class="card-cover" :style="{ backgroundImage: `url(${data.cover || ''})` }">
      <div class="overlay"></div>
      <h2 class="series-title">{{ data.title }}</h2>
    </div>

    <div class="card-content">
      <p class="series-desc">{{ data.summary }}</p>
      <div class="card-footer">
        <span class="article-count">共 {{ data.article_count ?? 0 }} 篇文章</span>
        <span class="read-btn">进入专栏 →</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

export interface SeriesData {
  id: number;
  title: string;
  summary: string;
  cover: string;
  article_count?: number;
}

const props = defineProps<{
  data: SeriesData;
}>();

const router = useRouter();

const handleClick = () => {
  router.push({ path: `/series/${props.data.id}`, query: { title: props.data.title } });
};
</script>

<style scoped>
.series-card {
  background: var(--card-bg);
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border);
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.03);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.series-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.08);
  border-color: var(--primary-color, #409eff);
}

.card-cover {
  height: 220px;
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  align-items: flex-end;
  padding: 20px;
  flex-shrink: 0;
  background-color: #30363d;
}

.overlay {
  position: absolute; top: 0; left: 0; right: 0; bottom: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
}

.series-title {
  position: relative;
  z-index: 1;
  color: #fff;
  font-size: 22px;
  margin: 0;
  line-height: 1.4;
}

.card-content {
  padding: 25px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.series-desc {
  color: var(--text);
  font-size: 15px;
  line-height: 1.6;
  margin-bottom: 20px;
  flex: 1;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  padding-top: 15px;
  margin-top: auto;
}

.article-count { font-size: 13px; color: var(--text-secondary); }
.read-btn { font-size: 14px; color: var(--primary-color); font-weight: 500; transition: color 0.3s;}
.series-card:hover .read-btn { color: #3a8ee6; }
</style>
