<template>
  <aside class="sidebar">
    <div class="sidebar-section">
      <h3 class="sidebar-title">关于我</h3>
      <div class="about-me">
        <img src="/src/assets/images/avatar.png" alt="头像" class="avatar">
        <p class="bio">我是一名前端开发者，热爱技术，喜欢分享。</p>
      </div>
    </div>
    
    <div class="sidebar-section">
      <h3 class="sidebar-title">分类</h3>
      <ul class="category-list">
        <li v-for="category in categories" :key="category.id">
          <router-link :to="`/category/${category.id}`">
            {{ category.name }} ({{ category.count }})
          </router-link>
        </li>
      </ul>
    </div>
    
    <div class="sidebar-section">
      <h3 class="sidebar-title">标签</h3>
      <div class="tag-cloud">
        <router-link 
          v-for="tag in tags" 
          :key="tag.id"
          :to="`/tag/${tag.id}`"
          class="tag-item"
          :style="{ fontSize: `${14 + tag.count * 2}px` }"
        >
          {{ tag.name }}
        </router-link>
      </div>
    </div>
    
    <div class="sidebar-section">
      <h3 class="sidebar-title">最新文章</h3>
      <ul class="recent-articles">
        <li v-for="article in recentArticles" :key="article.id">
          <router-link :to="`/article/${article.id}`">
            {{ article.title }}
          </router-link>
        </li>
      </ul>
    </div>
  </aside>
</template>

<script setup lang="ts">
// 模拟数据
const categories = [
  { id: 1, name: '前端', count: 12 },
  { id: 2, name: '后端', count: 8 },
  { id: 3, name: '生活', count: 5 },
  { id: 4, name: '技术', count: 15 },
];

const tags = [
  { id: 1, name: 'Vue', count: 10 },
  { id: 2, name: 'React', count: 8 },
  { id: 3, name: 'TypeScript', count: 12 },
  { id: 4, name: 'Node.js', count: 7 },
  { id: 5, name: 'Docker', count: 5 },
];

const recentArticles = [
  { id: 1, title: 'Vue 3 Composition API 详解' },
  { id: 2, title: 'TypeScript 高级类型技巧' },
  { id: 3, title: 'Docker 容器化部署实践' },
  { id: 4, title: 'React Hooks 最佳实践' },
  { id: 5, title: '前端性能优化指南' },
];
</script>

<style scoped>
.sidebar {
  width: 100%;
  max-width: 300px;
}

.sidebar-section {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 20px;
}

.sidebar-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #303133;
  border-bottom: 1px solid #e4e7ed;
  padding-bottom: 10px;
}

.about-me {
  text-align: center;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-bottom: 10px;
  object-fit: cover;
}

.bio {
  font-size: 14px;
  color: #606266;
  line-height: 1.5;
}

.category-list {
  list-style: none;
  padding: 0;
}

.category-list li {
  margin-bottom: 10px;
}

.category-list a {
  color: #606266;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
  &:hover {
    color: #409eff;
  }
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag-item {
  padding: 4px 10px;
  border-radius: 12px;
  background-color: #f5f7fa;
  color: #606266;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s;
  &:hover {
    background-color: #e6f7ff;
    color: #409eff;
  }
}

.recent-articles {
  list-style: none;
  padding: 0;
}

.recent-articles li {
  margin-bottom: 10px;
}

.recent-articles a {
  color: #606266;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  &:hover {
    color: #409eff;
  }
}
</style>