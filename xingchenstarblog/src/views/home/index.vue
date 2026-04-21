<template>
  <MainLayout>
    <div class="home">
      <div class="hero">
        <h1>欢迎来到星尘博客</h1>
        <p>记录生活，分享知识</p>
      </div>
      <div class="articles">
        <ArticleCard 
          v-for="article in articles" 
          :key="article.id" 
          :article="article"
        />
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
import MainLayout from '../../layouts/MainLayout.vue';
import ArticleCard from '../../components/blog/ArticleCard.vue';
import Pagination from '../../components/common/Pagination.vue';
import { useArticleStore } from '../../store/modules/article';

const articleStore = useArticleStore();
const page = ref(1);
const pageSize = ref(10);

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
.home {
  padding: 20px 0;
}

.hero {
  text-align: center;
  margin-bottom: 40px;
  padding: 60px 0;
  background-color: #f5f7fa;
  border-radius: 8px;
}

.hero h1 {
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #303133;
}

.hero p {
  font-size: 16px;
  color: #606266;
}

.articles {
  margin-bottom: 30px;
}
</style>