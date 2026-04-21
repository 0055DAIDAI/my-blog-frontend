<template>
  <MainLayout>
    <div class="search-page">
      <div class="search-header">
        <h1>搜索结果</h1>
        <div class="search-form">
          <input 
            type="text" 
            v-model="keyword" 
            placeholder="输入关键词搜索" 
            class="search-input"
          />
          <button @click="handleSearch" class="search-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/>
              <path d="m21 21-4.35-4.35" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      <div class="search-results">
        <ArticleCard 
          v-for="article in articles" 
          :key="article.id" 
          :article="article"
        />
        <div v-if="articles.length === 0" class="no-results">
          没有找到相关文章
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
import Pagination from '../../components/common/Pagination.vue';
import { useArticleStore } from '../../store/modules/article';

const route = useRoute();
const articleStore = useArticleStore();
const keyword = ref('');
const page = ref(1);
const pageSize = ref(10);

const articles = computed(() => articleStore.articles);
const totalPages = computed(() => Math.ceil(articleStore.total / pageSize.value));

const handleSearch = () => {
  // 模拟搜索功能
  articleStore.fetchArticles();
};

const handlePageChange = (newPage: number) => {
  page.value = newPage;
  articleStore.setPage(newPage);
};

onMounted(() => {
  // 从路由参数中获取搜索关键词
  const searchKeyword = route.query.keyword as string;
  if (searchKeyword) {
    keyword.value = searchKeyword;
  }
  articleStore.fetchArticles();
});
</script>

<style scoped>
.search-page {
  padding: 20px 0;
}

.search-header {
  margin-bottom: 30px;
}

.search-header h1 {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #303133;
}

.search-form {
  display: flex;
  max-width: 500px;
}

.search-input {
  flex: 1;
  padding: 10px 15px;
  border: 1px solid #e4e7ed;
  border-radius: 4px 0 0 4px;
  font-size: 14px;
  outline: none;
  &:focus {
    border-color: #409eff;
  }
}

.search-btn {
  padding: 0 20px;
  border: none;
  border-radius: 0 4px 4px 0;
  background-color: #409eff;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.3s;
  &:hover {
    background-color: #66b1ff;
  }
}

.search-results {
  margin-bottom: 30px;
}

.no-results {
  text-align: center;
  padding: 60px 0;
  color: #909399;
  font-size: 16px;
}
</style>