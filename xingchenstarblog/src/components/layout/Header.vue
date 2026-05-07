<template>
  <header class="header">
    <div class="container">
      <div class="header-content">
        <div class="logo">
          <router-link to="/">
            <h1>星辰博客</h1>
          </router-link>
        </div>
        
<nav class="nav">
  <!-- 首页：只有当路径完完全全是 '/' 时才高亮 -->
  <router-link 
    to="/" 
    class="nav-item" 
    :class="{ 'active-nav': $route.path === '/' }"
  >首页</router-link>
  
  <!-- 项目空间：只要路径里包含 '/project' 就高亮 -->
  <router-link 
    to="/project" 
    class="nav-item" 
    :class="{ 'active-nav': $route.path.includes('/project') }"
  >项目空间</router-link>
  
  <!-- 技术探索：只要路径里包含 '/tech' 就高亮 -->
  <router-link 
    to="/tech" 
    class="nav-item" 
    :class="{ 'active-nav': $route.path.includes('/tech') }"
  >技术探索</router-link>
  
  <router-link 
    to="/life" 
    class="nav-item" 
    :class="{ 'active-nav': $route.path.includes('/life') }"
  >碎碎念</router-link>
</nav>

        <div class="header-right">
          <router-link to="/login" class="user-login" title="登录">
            <span class="login-text">登录</span>
          </router-link>
          <button class="theme-toggle" @click="toggleTheme" title="切换主题">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <template v-if="isDark">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.07l1.42-1.42M18.36 5.64l1.42-1.42" />
              </template>
              <path v-else d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
const isDark = ref(false);

const toggleTheme = () => {
  isDark.value = !isDark.value;
  const theme = isDark.value ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme); // 推荐使用 attribute 更好控制
  document.documentElement.classList.toggle('dark', isDark.value);
  localStorage.setItem('theme', theme);
};

onMounted(() => {
  // 增加系统偏好检测
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    isDark.value = true;
    document.documentElement.classList.add('dark');
    document.documentElement.setAttribute('data-theme', 'dark');
  }
});
</script>

<style scoped>
/* 定义局部使用的变量，方便维护 */
.header {
  /* 使用 CSS 变量，这些变量在全局定义 */
  background-color: var(--header-bg);
  box-shadow: 0 2px 8px var(--header-shadow);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
  transition: background-color 0.3s, box-shadow 0.3s;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.logo a {
  text-decoration: none;
}

.logo h1 {
  font-size: 22px;
  font-weight: 700;
  margin: 0;
  color: var(--primary-color, #409eff);
}

.nav {
  display: flex;
  gap: 30px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-item {
  font-size: 15px;
  color: var(--text-h);
  text-decoration: none;
  padding: 8px 0;
  position: relative;
  transition: color 0.2s;
}

.nav-item:hover {
  color: #409eff;
}

.nav-item.active-nav {
  color: var(--primary-color, #409eff);
  font-weight: 600;
}

.nav-item.active-nav::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 3px;
  background-color: var(--primary-color, #409eff);
  border-radius: 2px;
}

.user-login {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  color: var(--text-h);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--border);
  transition: all 0.3s ease;
  background: transparent;
}

.admin-publish {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  color: var(--text-h);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--border);
  transition: all 0.3s ease;
  background: transparent;
}

.user-login:hover {
  background-color: var(--bg-secondary);
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.theme-toggle {
  background: none;
  border: 1px solid var(--border);
  cursor: pointer;
  color: var(--text-h);
  padding: 6px;
  width: 34px;
  height: 34px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.theme-toggle:hover {
  background-color: var(--bg-secondary);
  border-color: var(--primary-color);
  color: var(--primary-color);
}


</style>