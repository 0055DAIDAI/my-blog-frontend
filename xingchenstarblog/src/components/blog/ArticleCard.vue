<template>
  <div class="article-card">
    <div class="article-header">
      <h2 class="article-title">
        <router-link :to="`/article/${article.id}`">{{ article.title }}</router-link>
      </h2>
      <div class="article-meta">
        <span class="meta-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 8V12L15 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/>
          </svg>
          {{ formatDate(article.createdAt) }}
        </span>
        <span class="meta-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15C10.9391 15 9.92172 15.4214 9.17157 16.1716C8.42143 16.9217 8 17.9391 8 19V21" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
          </svg>
          {{ article.author }}
        </span>
        <span class="meta-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          {{ article.views }} 阅读
        </span>
      </div>
    </div>
    <div class="article-excerpt">
      {{ article.excerpt }}
    </div>
    <div class="article-footer">
      <div class="article-tags">
        <router-link 
          v-for="tag in article.tags" 
          :key="tag.id"
          :to="`/tag/${tag.id}`"
          class="tag"
        >
          {{ tag.name }}
        </router-link>
      </div>
      <router-link :to="`/article/${article.id}`" class="read-more">
        阅读更多
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M12 5L19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  article: {
    id: number;
    title: string;
    excerpt: string;
    createdAt: string;
    author: string;
    views: number;
    tags: Array<{
      id: number;
      name: string;
    }>;
  };
}>();

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
};
</script>

<style scoped>
.article-card {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 20px;
  transition: all 0.3s;
  &:hover {
    box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.15);
    transform: translateY(-2px);
  }
}

.article-header {
  margin-bottom: 15px;
}

.article-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 10px;
  & a {
    color: #303133;
    text-decoration: none;
    transition: color 0.3s;
    &:hover {
      color: #409eff;
    }
  }
}

.article-meta {
  display: flex;
  gap: 15px;
  font-size: 12px;
  color: #909399;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.article-excerpt {
  font-size: 14px;
  color: #606266;
  line-height: 1.5;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.article-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.article-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  padding: 2px 8px;
  border-radius: 10px;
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

.read-more {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #409eff;
  font-size: 14px;
  text-decoration: none;
  transition: all 0.3s;
  &:hover {
    color: #66b1ff;
  }
}
</style>