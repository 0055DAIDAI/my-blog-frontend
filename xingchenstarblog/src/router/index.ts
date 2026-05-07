import { createRouter, createWebHistory } from 'vue-router';
import { isAdmin } from '@/store/auth'; // 引入状态

const routes = [
// ================= C端：前台阅读区 =================
  {
    path: '/',
    component: () => import('@/layouts/UserLayout.vue'), // C端的画框
    children: [
      {
        path: '', // 默认首页
        name: 'home',
        component: () => import('@/views/user/home.vue') // 你刚改好的首页
      },
      {
        path: 'project', 
        name: 'projectHub',
        component: () => import('@/views/user/project.vue')
      },
      {
        path: 'tech',
        name: 'techHub',
        component: () => import('@/views/user/tech.vue')
      },
      {
        path: 'life',
        name: 'lifeHub',
        component: () => import('@/views/user/life.vue')
      },
      {
        path: 'series/:id',
        name: 'seriesDetail',
        component: () => import('@/views/user/SeriesDetail.vue')
      },
      {
        path: 'article/:id',
        name: 'articleDetail',
        component: () => import('@/views/user/ArticleDetail.vue')
      }
      // 未来如果你做了碎碎念，直接加在这里：
      //{ path: 'life', component: () => import('@/views/life/index.vue') },
    ]
  },
// ================= 独立页面区 =================
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login/login.vue')
    // 注意：登录页通常不需要 MainLayout 里的导航栏，所以它作为独立路由放在外面
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/login/register.vue')
  },
  // ================= B端：后台管理区 =================
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'), 
    meta: { requiresAdmin: true },
    children: [
      { path: '', redirect: '/admin/dashboard' },
      { path: 'dashboard', component: () => import('@/views/admin/Dashboard.vue') },
      { path: 'articles', component: () => import('@/views/admin/ArticleManage.vue') }, // 内容管理列表
      { path: 'publish', component: () => import('@/views/admin/Publish.vue') },        // 写文章编辑器
      { path: 'series', component: () => import('@/views/admin/SeriesManage.vue') },    // 系列管理
      { path: 'comments', component: () => import('@/views/admin/CommentManage.vue') }, // 互动管理
      { path: 'users', component: () => import('@/views/admin/UserManage.vue') }        // 用户管理
    ]
  },
    // --- 关键：404 兜底路由 ---
    {
      path: '/:pathMatch(.*)*', 
      name: 'NotFound',
      component: () => import('@/views/error/404.vue')
    }
  ];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, _from, next) => {
  
  // 检查要去的目标页面是否需要管理员权限
  if (to.meta.requiresAdmin && !isAdmin.value) {
    // 权限不足，打回首页（或者跳到登录页）
    next('/'); 
  } else {
    // 正常放行
    next(); 
  }
});

export default router;