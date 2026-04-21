<template>
  <MainLayout>
    <div class="article-detail">
      <div class="article-header">
        <h1>{{ article?.title }}</h1>
        <div class="article-meta">
          <span class="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
            </svg>
            {{ formatDate(article?.createdAt || '') }}
          </span>
          <span class="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15C10.9391 15 9.92172 15.4214 9.17157 16.1716C8.42143 16.9217 8 17.9391 8 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
            </svg>
            {{ article?.author }}
          </span>
          <span class="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            {{ article?.views }} 阅读
          </span>
          <span class="meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 20h9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            {{ article?.category.name }}
          </span>
        </div>
        <div class="article-tags">
          <router-link 
            v-for="tag in article?.tags" 
            :key="tag.id"
            :to="`/tag/${tag.id}`"
            class="tag"
          >
            {{ tag.name }}
          </router-link>
        </div>
      </div>
      <div class="article-content">
        <MarkdownRenderer :markdown="article?.content || ''" />
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import MainLayout from '../../layouts/MainLayout.vue';
import MarkdownRenderer from '../../components/blog/MarkdownRenderer.vue';
import { useArticleStore } from '../../store/modules/article';
import { formatDate } from '../../utils/format';

const route = useRoute();
const articleStore = useArticleStore();
const article = computed(() => articleStore.currentArticle);

onMounted(() => {
  const id = Number(route.params.id);
  articleStore.fetchArticleById(id);
});
</script>

<style scoped>
.article-detail {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 30px;
}

.article-header {
  margin-bottom: 30px;
}

.article-header h1 {
  font-size: 28px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #303133;
}

.article-meta {
  display: flex;
  gap: 20px;
  font-size: 14px;
  color: #909399;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.article-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.tag {
  padding: 4px 12px;
  border-radius: 12px;
  background-color: #f5f7fa;
  color: #606266;
  font-size: 12px;
  text-decoration: none;
  transition: all 0.3s;
  &:hover {
    background-color: #e6f7ff;
    color: #409eff;
  }
}

.article-content {
  line-height: 1.8;
  color: #303133;
}
</style>