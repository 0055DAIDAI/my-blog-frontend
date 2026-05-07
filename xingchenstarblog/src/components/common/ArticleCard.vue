<template>
  <div class="series-card" @click="$emit('click', series.id)">
    <div class="series-info">
      <h3 class="series-title">{{ series.name }}</h3>
      <p class="series-summary">{{ series.summary }}</p>
      
      <div class="series-stats">
        <span class="stat-item">
          <el-icon><View /></el-icon> {{ formatNumber(series.totalViews) }}
        </span>
        <span class="stat-item">
          <el-icon><Star /></el-icon> {{ formatNumber(series.totalLikes) }}
        </span>
        <span class="stat-item">
          <el-icon><ChatLineRound /></el-icon> {{ formatNumber(series.totalComments) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { View, Star, ChatLineRound } from '@element-plus/icons-vue';

defineProps<{
  series: any;
}>();

defineEmits(['click']);

// 数字格式化，比如 15200 转为 1.5w
const formatNumber = (num: number) => {
  return num >= 10000 ? (num / 10000).toFixed(1) + 'w' : num;
};
</script>

<style lang="scss" scoped>
.series-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 30px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 200px;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 30px rgba(0,0,0,0.1);
    border-color: var(--primary-color);
    
    .series-title { color: var(--primary-color); }
  }
}

.series-title {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 15px 0;
  color: var(--text-h);
  transition: color 0.3s;
}

.series-summary {
  font-size: 15px;
  color: var(--text);
  line-height: 1.6;
  margin-bottom: 25px;
  /* 摘要最多显示三行 */
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.series-stats {
  display: flex;
  gap: 20px;
  font-size: 14px;
  color: var(--text-secondary);

  .stat-item {
    display: flex;
    align-items: center;
    gap: 6px;

    .el-icon { font-size: 18px; }
  }
}
</style>