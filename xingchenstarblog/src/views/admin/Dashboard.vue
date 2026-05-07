<template>
  <div class="dashboard">
    <h2 class="page-title">数据看板</h2>
    
    <!-- 今日数据 -->
    <h3 class="section-title">今日概况</h3>
    <div class="stat-grid">
      <div class="stat-card highlight">
        <div class="stat-title">今日浏览量</div>
        <div class="stat-value">{{ todayStats.views }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">今日评论</div>
        <div class="stat-value">{{ todayStats.comments }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">今日点赞</div>
        <div class="stat-value">{{ todayStats.likes }}</div>
      </div>
    </div>

    <!-- 总计数据 -->
    <h3 class="section-title">全站总计</h3>
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-title">总阅读量</div>
        <div class="stat-value">{{ totalStats.views }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">总评论数</div>
        <div class="stat-value">{{ totalStats.comments }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-title">总点赞数</div>
        <div class="stat-value">{{ totalStats.likes }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// Mock 数据
const todayStats = ref({ views: 342, comments: 12, likes: 45 });
const totalStats = ref({ views: 125030, comments: 3420, likes: 8900 });
</script>

<style scoped>
.page-title { margin-top: 0; margin-bottom: 30px; font-size: 24px; color: var(--text-h); }
.section-title { font-size: 16px; color: var(--text); margin: 20px 0 15px; border-left: 4px solid var(--primary-color); padding-left: 10px; }
.stat-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 40px; }
.stat-card { background: var(--card-bg); padding: 25px; border-radius: 8px; box-shadow: 0 2px 12px rgba(0,0,0,0.05); text-align: center; border: 1px solid var(--border); transition: transform 0.3s; }
.stat-card:hover { transform: translateY(-5px); }
.stat-card.highlight { background: linear-gradient(135deg, var(--primary-color) 0%, #3a8ee6 100%); color: white; border: none; }
.stat-card.highlight .stat-title { color: rgba(255,255,255,0.8); }
.stat-title { font-size: 14px; color: var(--text-secondary); margin-bottom: 10px; }
.stat-value { font-size: 32px; font-weight: bold; color: var(--text-h); }
.stat-card.highlight .stat-value { color: #fff; }
</style>