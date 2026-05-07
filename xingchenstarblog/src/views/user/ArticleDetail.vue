<template>
  <div class="article-detail-container">
    <div class="back-nav">
      <router-link v-if="seriesId" :to="`/series/${seriesId}`" class="back-link">
        ← 返回专栏目录
      </router-link>
      <router-link v-else to="/" class="back-link">← 返回首页</router-link>
    </div>

    <div v-if="loading" class="loading-hint" v-loading="true">加载文章中...</div>

    <template v-else>
      <article class="article-body">
        <header class="article-header">
          <h1 class="article-title">{{ article.title }}</h1>
        </header>

        <div class="article-content markdown-body" v-html="renderedHtml"></div>
      </article>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { marked } from 'marked';
import { getPublicArticleDetail } from '@/api/public';

interface ArticleDetail {
  id: number;
  title: string;
  content_html: string;
  content_md: string;
  status: number;
}

const route = useRoute();
const articleId = Number(route.params.id);
const seriesId = route.query.series as string;

const loading = ref(false);
const article = ref<ArticleDetail>({
  id: 0,
  title: '',
  content_html: '',
  content_md: '',
  status: 0
});

const renderedHtml = computed(() => {
  if (article.value.content_html) return article.value.content_html;
  if (article.value.content_md) return marked.parse(article.value.content_md) as string;
  return '';
});

onMounted(async () => {
  loading.value = true;
  try {
    const data: any = await getPublicArticleDetail(articleId);
    article.value = data;
  } catch {
    ElMessage.error('文章加载失败');
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.article-detail-container { max-width: 860px; margin: 0 auto; padding: 40px 20px; }

.back-nav { margin-bottom: 30px; }
.back-link { color: var(--primary-color); text-decoration: none; font-size: 14px; }
.back-link:hover { opacity: 0.8; }

.loading-hint { text-align: center; padding: 80px 0; color: var(--text-secondary); }

.article-header { margin-bottom: 40px; padding-bottom: 25px; border-bottom: 1px solid var(--border); }
.article-title { font-size: 32px; color: var(--text-h); margin: 0; line-height: 1.4; }

.article-content { line-height: 1.9; font-size: 16px; color: var(--text-h); }

.markdown-body h1 { font-size: 28px; margin: 30px 0 15px; color: var(--text-h); }
.markdown-body h2 { font-size: 24px; margin: 25px 0 12px; color: var(--text-h); }
.markdown-body h3 { font-size: 20px; margin: 20px 0 10px; color: var(--text-h); }
.markdown-body p { margin: 10px 0; }
.markdown-body pre { background: var(--code-bg); padding: 18px; border-radius: 6px; overflow-x: auto; }
.markdown-body code { background: var(--code-bg); padding: 2px 6px; border-radius: 3px; font-size: 0.9em; }
.markdown-body blockquote { border-left: 3px solid var(--primary-color); padding: 5px 15px; color: var(--text-secondary); margin: 15px 0; }
.markdown-body img { max-width: 100%; border-radius: 8px; }
</style>
