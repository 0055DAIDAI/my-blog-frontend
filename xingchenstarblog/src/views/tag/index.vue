<template>
  <MainLayout>
    <div class="tag-page">
      <div class="tag-header">
        <h1>{{ currentTag ? currentTag.name : '标签' }}</h1>
      </div>
      <div class="tag-content">
        <div class="tag-cloud">
          <TagList 
            title="所有标签" 
            :tags="tags" 
            :active-tag-id="currentTagId"
          />
        </div>
        <div class="tag-articles">
          <ArticleCard 
            v-for="article in articles" 
            :key="article.id" 
            :article="article"
          />
          <div v-if="articles.length === 0" class="no-articles">
            该标签下暂无文章
          </div>
        </div>
      </div>
      <Pagination 
        :current-page="page" 
        :total-pages="totalPages"
        @page-change="handlePageChange"
      />
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import MainLayout from '../../layouts/MainLayout.vue';
import ArticleCard from '../../components/blog/ArticleCard.vue';
import TagList from '../../components/blog/TagList.vue';
import Pagination from '../../components/common/Pagination.vue';
import { useArticleStore } from '../../store/modules/article';

const route = useRoute();
const articleStore = useArticleStore();
const page = ref(1);
const pageSize = ref(10);

// 模拟标签数据
const tags = ref([
  { id: 1, name: 'Vue', count: 10 },
  { id: 2, name: 'React', count: 8 },
  { id: 3, name: 'TypeScript', count: 12 },
  { id: 4, name: 'Node.js', count: 7 },
  { id: 5, name: 'Docker', count: 5 },
]);

const currentTagId = computed(() => {
  const id = route.params.id;
  return id ? Number(id) : undefined;
});

const currentTag = computed(() => {
  return tags.value.find(tag => tag.id === currentTagId.value);
});

const articles = computed(() => articleStore.articles);
const totalPages = computed(() => Math.ceil(articleStore.total / pageSize.value));

const handlePageChange = (newPage: number) => {
  page.value = newPage;
  articleStore.setPage(newPage);
};

onMounted(() => {
  articleStore.fetchArticles();
});
</script>

<style scoped>
.tag-page {
  padding: 20px 0;
}

.tag-header {
  margin-bottom: 30px;
}

.tag-header h1 {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #303133;
}

.tag-content {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.tag-cloud {
  flex: 0 0 250px;
}

.tag-articles {
  flex: 1;
  min-width: 600px;
}

.no-articles {
  text-align: center;
  padding: 60px 0;
  color: #909399;
  font-size: 16px;
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

@media (max-width: 768px) {
  .tag-content {
    flex-direction: column;
  }
  
  .tag-cloud {
    flex: 1;
  }
  
  .tag-articles {
    min-width: 100%;
  }
}
</style>