import { defineStore } from 'pinia'
import type { Article } from '../../types/article'
// import { getArticles, getArticleById } from '../../api/article'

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
      return state.articles.find(article => article.id === id);
    },
    paginatedArticles: (state) => {
      const start = (state.page - 1) * state.pageSize;
      const end = start + state.pageSize;
      return state.articles.slice(start, end);
    }
  },
  actions: {
    async fetchArticles() {
      this.loading = true;
      this.error = null;
      try {
        // 模拟API请求
        await new Promise(resolve => setTimeout(resolve, 500));
        // 模拟数据
        this.articles = [
          {
            id: 1,
            title: 'Vue 3 Composition API 详解',
            content: '# Vue 3 Composition API\n\nComposition API 是 Vue 3 中引入的新特性...',
            excerpt: 'Composition API 是 Vue 3 中引入的新特性，它提供了一种更灵活的方式来组织组件逻辑...',
            createdAt: '2026-04-01T00:00:00Z',
            updatedAt: '2026-04-01T00:00:00Z',
            author: '星尘',
            views: 1234,
            tags: [
              { id: 1, name: 'Vue' },
              { id: 3, name: 'TypeScript' }
            ],
            category: { id: 1, name: '前端' }
          },
          {
            id: 2,
            title: 'TypeScript 高级类型技巧',
            content: '# TypeScript 高级类型技巧\n\nTypeScript 提供了丰富的类型系统...',
            excerpt: 'TypeScript 提供了丰富的类型系统，包括泛型、条件类型、映射类型等...',
            createdAt: '2026-03-25T00:00:00Z',
            updatedAt: '2026-03-25T00:00:00Z',
            author: '星尘',
            views: 987,
            tags: [
              { id: 3, name: 'TypeScript' }
            ],
            category: { id: 1, name: '前端' }
          },
          {
            id: 3,
            title: 'Docker 容器化部署实践',
            content: '# Docker 容器化部署实践\n\nDocker 是一种轻量级的容器技术...',
            excerpt: 'Docker 是一种轻量级的容器技术，它可以帮助开发者更方便地打包、分发和运行应用...',
            createdAt: '2026-03-20T00:00:00Z',
            updatedAt: '2026-03-20T00:00:00Z',
            author: '星尘',
            views: 765,
            tags: [
              { id: 5, name: 'Docker' }
            ],
            category: { id: 4, name: '技术' }
          }
        ];
        this.total = this.articles.length;
      } catch (error) {
        this.error = '获取文章列表失败';
        console.error(error);
      } finally {
        this.loading = false;
      }
    },
    async fetchArticleById(id: number) {
      this.loading = true;
      this.error = null;
      try {
        // 模拟API请求
        await new Promise(resolve => setTimeout(resolve, 300));
        // 模拟数据
        this.currentArticle = {
          id: id,
          title: 'Vue 3 Composition API 详解',
          content: '# Vue 3 Composition API\n\nComposition API 是 Vue 3 中引入的新特性，它提供了一种更灵活的方式来组织组件逻辑。\n\n## 为什么需要 Composition API？\n\n在 Vue 2 中，我们使用 Options API 来组织组件逻辑，但是当组件变得复杂时，相关的逻辑会分散在不同的选项中，导致代码难以维护。\n\n## 如何使用 Composition API？\n\n使用 Composition API，我们可以将相关的逻辑组织在一起，使代码更加清晰和可维护。',
          excerpt: 'Composition API 是 Vue 3 中引入的新特性，它提供了一种更灵活的方式来组织组件逻辑...',
          createdAt: '2026-04-01T00:00:00Z',
          updatedAt: '2026-04-01T00:00:00Z',
          author: '星尘',
          views: 1234,
          tags: [
            { id: 1, name: 'Vue' },
            { id: 3, name: 'TypeScript' }
          ],
          category: { id: 1, name: '前端' }
        };
      } catch (error) {
        this.error = '获取文章详情失败';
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