<template>
  <MainLayout>
    <div class="category-page">
      <div class="category-header">
        <h1>{{ currentCategory ? currentCategory.name : '分类' }}</h1>
      </div>
      <div class="category-content">
        <div class="category-list">
          <TagList 
            title="所有分类" 
            :tags="categories" 
            :active-tag-id="currentCategoryId"
          />
        </div>
        <div class="category-articles">
          <ArticleCard 
            v-for="article in articles" 
            :key="article.id" 
            :article="article"
          />
          <div v-if="articles.length === 0" class="no-articles">
            该分类下暂无文章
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

// 模拟分类数据
const categories = ref([
  { id: 1, name: '前端', count: 12 },
  { id: 2, name: '后端', count: 8 },
  { id: 3, name: '生活', count: 5 },
  { id: 4, name: '技术', count: 15 },
]);

const currentCategoryId = computed(() => {
  const id = route.params.id;
  return id ? Number(id) : undefined;
});

const currentCategory = computed(() => {
  return categories.value.find(category => category.id === currentCategoryId.value);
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
.category-page {
  padding: 20px 0;
}

.category-header {
  margin-bottom: 30px;
}

.category-header h1 {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #303133;
}

.category-content {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.category-list {
  flex: 0 0 250px;
}

.category-articles {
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
  .category-content {
    flex-direction: column;
  }
  
  .category-list {
    flex: 1;
  }
  
  .category-articles {
    min-width: 100%;
  }
}
</style>