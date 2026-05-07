<template>
  <div class="series-reader">
    <!-- 左侧边栏：复用 layout/Sidebar -->
    <div class="sidebar-wrapper" :class="{ collapsed: sidebarCollapsed }">
      <Sidebar
        :is-collapsed="sidebarCollapsed"
        :series-title="seriesTitle"
        :menu-groups="menuGroups"
        :active-path="String(activeArticleId)"
        @toggle="sidebarCollapsed = !sidebarCollapsed"
        @select-article="handleSelectArticle"
      />
    </div>

    <!-- 右侧内容区 -->
    <main class="content-area">
      <div class="content-topbar">
        <router-link to="/" class="back-link">← 返回首页</router-link>
        <span v-if="sidebarCollapsed" class="collapsed-title">{{ seriesTitle }}</span>
      </div>

      <div v-if="!activeArticleId" class="content-empty">
        <div class="empty-icon">📖</div>
        <p>从左侧目录选择一篇文章开始阅读</p>
      </div>

      <div v-else-if="contentLoading" class="content-loading" v-loading="true">加载中...</div>

      <article v-else class="article-body">
        <header class="article-header">
          <h1 class="article-title">{{ articleData.title }}</h1>
        </header>
        <div class="article-content markdown-body" v-html="renderedHtml"></div>
      </article>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { marked } from 'marked';
import { getPublicArticleList, getPublicArticleDetail } from '@/api/public';
import Sidebar from '@/components/layout/Sidebar.vue';

interface ArticleItem {
  id: number;
  title: string;
  chapter_order: number;
}

interface ArticleDetail {
  id: number;
  title: string;
  content_html: string;
  content_md: string;
  status: number;
}

const route = useRoute();
const router = useRouter();
const seriesId = Number(route.params.id);

const sidebarCollapsed = ref(false);
const loading = ref(false);
const contentLoading = ref(false);
const seriesTitle = ref('');
const articles = ref<ArticleItem[]>([]);
const activeArticleId = ref<number>(0);
const articleData = ref<ArticleDetail>({ id: 0, title: '', content_html: '', content_md: '', status: 0 });

const menuGroups = computed(() => [
  {
    title: '目录',
    items: articles.value.map(a => ({ name: a.title, path: String(a.id) })),
  },
]);

const renderedHtml = computed(() => {
  if (articleData.value.content_html) return articleData.value.content_html;
  if (articleData.value.content_md) return marked.parse(articleData.value.content_md) as string;
  return '';
});

onMounted(async () => {
  seriesTitle.value = (route.query.title as string) || `专栏 #${seriesId}`;

  loading.value = true;
  try {
    const data: any = await getPublicArticleList(seriesId);
    articles.value = Array.isArray(data) ? data : [];
    const articleParam = Number(route.query.article);
    if (articleParam) {
      activeArticleId.value = articleParam;
      await loadArticle(articleParam);
    }
  } catch {
    ElMessage.error('获取专栏目录失败');
  } finally {
    loading.value = false;
  }
});

watch(() => route.query.article, async (newVal) => {
  const id = Number(newVal);
  if (id && id !== activeArticleId.value) {
    activeArticleId.value = id;
    await loadArticle(id);
  }
});

function handleSelectArticle(path: string) {
  const articleId = Number(path);
  router.push({ query: { ...route.query, article: String(articleId) } });
}

async function loadArticle(articleId: number) {
  contentLoading.value = true;
  try {
    const data: any = await getPublicArticleDetail(articleId);
    articleData.value = data;
  } catch {
    ElMessage.error('文章加载失败');
  } finally {
    contentLoading.value = false;
  }
}
</script>

<style scoped>
.series-reader {
  display: flex;
  height: calc(100vh - 64px);
  background: var(--bg-secondary);
  transition: background-color 0.3s;
}

/* ======== 侧边栏容器 ======== */
.sidebar-wrapper {
  width: 280px;
  min-width: 280px;
  transition: width 0.3s, min-width 0.3s;
  overflow: visible;
}
.sidebar-wrapper.collapsed {
  width: 48px;
  min-width: 48px;
}

/* ======== 右侧内容区 ======== */
.content-area {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.content-topbar {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 14px 30px;
  background: var(--card-bg);
  border-bottom: 1px solid var(--border);
  min-height: 56px;
  transition: background-color 0.3s, border-color 0.3s;
}

.back-link {
  color: var(--primary-color);
  text-decoration: none;
  font-size: 14px;
  flex-shrink: 0;
}
.back-link:hover { opacity: 0.8; }

.collapsed-title { font-size: 14px; color: var(--text-secondary); }

.content-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
}

.empty-icon { font-size: 48px; margin-bottom: 16px; }

.content-loading {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
}

.article-body {
  padding: 40px 50px;
  max-width: 860px;
  flex: 1;
}

.article-header { margin-bottom: 30px; padding-bottom: 20px; border-bottom: 1px solid var(--border); }
.article-title { font-size: 28px; color: var(--text-h); margin: 0; line-height: 1.4; }

.article-content { line-height: 1.9; font-size: 16px; color: var(--text-h); }

.markdown-body h1 { font-size: 26px; margin: 28px 0 14px; color: var(--text-h); }
.markdown-body h2 { font-size: 22px; margin: 24px 0 12px; color: var(--text-h); }
.markdown-body h3 { font-size: 18px; margin: 20px 0 10px; color: var(--text-h); }
.markdown-body p { margin: 10px 0; }
.markdown-body pre { background: var(--code-bg); padding: 16px; border-radius: 6px; overflow-x: auto; }
.markdown-body code { background: var(--code-bg); padding: 2px 6px; border-radius: 3px; font-size: 0.9em; }
.markdown-body blockquote { border-left: 3px solid var(--primary-color); padding: 4px 14px; color: var(--text-secondary); margin: 14px 0; }
.markdown-body img { max-width: 100%; border-radius: 8px; }

@media (max-width: 768px) {
  .sidebar-wrapper { width: 260px; min-width: 260px; }
  .sidebar-wrapper.collapsed { width: 0; min-width: 0; }
  .article-body { padding: 20px 24px; }
}
</style>
