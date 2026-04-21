import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/home/index.vue')
    },
    {
      path: '/article/:id',
      name: 'article-detail',
      component: () => import('../views/article/Detail.vue')
    },
    {
      path: '/article/search',
      name: 'article-search',
      component: () => import('../views/article/Search.vue')
    },
    {
      path: '/category/:id?',
      name: 'category',
      component: () => import('../views/category/index.vue')
    },
    {
      path: '/tag/:id?',
      name: 'tag',
      component: () => import('../views/tag/index.vue')
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/about/index.vue')
    }
  ]
});

export default router;