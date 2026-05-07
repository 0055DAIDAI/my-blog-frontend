<template>
  <el-container class="admin-container">
    
    <!-- 1. 动态绑定宽度的侧边栏 -->
    <el-aside :width="isCollapse ? '64px' : '240px'" class="admin-sidebar">
      <div class="brand">
        <div class="logo-box">星</div>
        <!-- 收起时隐藏文字 -->
        <h2 v-show="!isCollapse">创作中心</h2>
      </div>
      
      <!-- 2. 绑定 collapse 属性的菜单 -->
      <el-menu
        :default-active="route.path"
        class="admin-menu"
        router
        :collapse="isCollapse"
        :collapse-transition="false"
      >
        <!-- 菜单项保持不变 -->
        <el-menu-item index="/admin/dashboard">
          <el-icon><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg></el-icon>
          <template #title><span>数据看板</span></template>
        </el-menu-item>

        <el-menu-item index="/admin/publish">
          <el-icon><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg></el-icon>
          <template #title><span>发布文章</span></template>
        </el-menu-item>

        <el-menu-item index="/admin/articles">
          <el-icon><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg></el-icon>
          <template #title><span>内容管理</span></template>
        </el-menu-item>

        <el-menu-item index="/admin/series">
          <el-icon><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none"><rect x="2" y="2" width="6" height="6" rx="1"></rect><rect x="10" y="2" width="12" height="6" rx="1"></rect><rect x="2" y="10" width="20" height="6" rx="1"></rect><rect x="2" y="18" width="8" height="6" rx="1"></rect><rect x="12" y="18" width="10" height="6" rx="1"></rect></svg></el-icon>
          <template #title><span>系列管理</span></template>
        </el-menu-item>

        <el-menu-item index="/admin/comments">
          <el-icon><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg></el-icon>
          <template #title><span>评论管理</span></template>
        </el-menu-item>

        <el-menu-item index="/admin/users">
          <el-icon><svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none"><path d="M17 20h5v-2a3 3 0 0 0-5.356-1.858M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.858M7 20H2v-2a3 3 0 0 1 5.356-1.858"></path></svg></el-icon>
          <template #title><span>用户管理</span></template>
        </el-menu-item>
      </el-menu>

      <!-- 底部返回按钮适配 -->
      <div class="sidebar-footer">
        <router-link to="/" class="back-home" :class="{ 'is-collapsed': isCollapse }">
          <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" style="flex-shrink: 0;"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
          <span v-show="!isCollapse">返回前台</span>
        </router-link>
      </div>
    </el-aside>

    <el-container>
      <!-- 3. 在 Header 左侧添加收缩控制按钮 -->
      <el-header class="admin-header">
        <div class="header-left">
          <!-- 点击切换状态 -->
          <div class="collapse-btn" @click="isCollapse = !isCollapse">
            <svg v-if="!isCollapse" viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            <svg v-else viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="10" y1="18" x2="21" y2="18"></line></svg>
          </div>
          <div class="breadcrumb">当前位置：{{ route.name || '管理后台' }}</div>
        </div>
        
        <!-- 极简的右上角：只有一个低调的退出图标 -->
        <div class="header-right">
          <el-tooltip content="退出登录" placement="bottom" effect="light">
            <div class="logout-btn" @click="handleLogout">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            </div>
          </el-tooltip>
        </div>
      </el-header>

      <el-main class="admin-main">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" :key="$route.fullPath" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { logout } from '@/store/auth';

const route = useRoute();
const router = useRouter();
const isCollapse = ref(false);

const handleLogout = () => {
  logout();
  router.push('/login');
};
</script>

<style scoped>
.admin-container { position: fixed; inset: 0; background-color: var(--bg-secondary); transition: background-color 0.3s; }

.admin-sidebar {
  background: var(--bg);
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--border);
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s;
  overflow-x: hidden;
}

.brand { height: 60px; display: flex; align-items: center; padding: 0 20px; gap: 12px; color: var(--text-h); border-bottom: 1px solid var(--border); overflow: hidden; white-space: nowrap; }
.logo-box { width: 32px; height: 32px; background: var(--primary-color); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0; color: #fff; }
.brand h2 { font-size: 16px; margin: 0; letter-spacing: 1px; }

.admin-menu { flex: 1; border-right: none; background: transparent !important; }
.admin-menu :deep(.el-menu-item) { color: var(--text) !important; }
.admin-menu :deep(.el-menu-item):hover { background-color: var(--bg-secondary) !important; color: var(--text-h) !important; }
.admin-menu :deep(.el-menu-item.is-active) { background-color: var(--primary-color) !important; color: #fff !important; }

.sidebar-footer { padding: 20px; border-top: 1px solid var(--border); }
.back-home { display: flex; align-items: center; justify-content: center; gap: 8px; padding: 10px; background: var(--bg-secondary); color: var(--text); text-decoration: none; border-radius: 6px; transition: 0.3s; white-space: nowrap; overflow: hidden; }
.back-home:hover { background: var(--bg-tertiary); color: var(--text-h); }
.back-home.is-collapsed { padding: 10px 0; }

.admin-header { background: var(--card-bg); display: flex; align-items: center; justify-content: space-between; padding: 0 20px; border-bottom: 1px solid var(--border); transition: background-color 0.3s; }
.header-left { display: flex; align-items: center; gap: 20px; }

.collapse-btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 4px; cursor: pointer; color: var(--text); transition: 0.2s; }
.collapse-btn:hover { background-color: var(--bg-secondary); color: var(--primary-color); }

.breadcrumb { color: var(--text); font-size: 14px; }
.user-profile { display: flex; align-items: center; gap: 10px; cursor: pointer; }
.username { font-size: 14px; font-weight: 500; outline: none; }

.admin-main { padding: 20px; overflow-x: hidden; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>