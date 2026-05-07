import { defineStore } from 'pinia'
import type { Article } from '@/types/blog'
import { getAdminArticles } from '@/api/article'

export const useArticleStore = defineStore('article', {
  state: () => ({
    articles: [] as Article[],
    currentArticle: null as Article | null,
    loading: false,
    error: null as string | null,
    total: 0,
    page: 1,
    pageSize: 10
  }),
  getters: {
    getArticleById: (state) => (id: number) => {
      return state.articles.find(article => article.ID === id);
    }
  },
  actions: {
    async fetchArticles(params?: { page?: number; page_size?: number; status?: string }) {
      this.loading = true;
      this.error = null;
      try {
        const data: any = await getAdminArticles(params);
        this.articles = data.list || [];
        this.total = data.total || 0;
      } catch (error) {
        this.error = '获取文章列表失败';
        console.error(error);
      } finally {
        this.loading = false;
      }
    },
    setPage(page: number) {
      this.page = page;
    },
    setPageSize(pageSize: number) {
      this.pageSize = pageSize;
    }
  }
});
