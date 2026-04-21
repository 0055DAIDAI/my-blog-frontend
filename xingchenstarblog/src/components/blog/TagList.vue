<template>
  <div class="tag-list">
    <div class="tag-list-header">
      <h3>{{ title }}</h3>
    </div>
    <div class="tag-list-content">
      <router-link 
        v-for="tag in tags" 
        :key="tag.id"
        :to="`/tag/${tag.id}`"
        class="tag-item"
        :class="{ active: activeTagId === tag.id }"
      >
        {{ tag.name }} ({{ tag.count }})
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  tags: Array<{
    id: number;
    name: string;
    count: number;
  }>;
  activeTagId?: number;
}>();
</script>

<style scoped>
.tag-list {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 20px;
}

.tag-list-header {
  margin-bottom: 15px;
}

.tag-list-header h3 {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
  color: #303133;
  border-bottom: 1px solid #e4e7ed;
  padding-bottom: 10px;
}

.tag-list-content {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tag-item {
  padding: 6px 12px;
  border-radius: 16px;
  background-color: #f5f7fa;
  color: #606266;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s;
  &:hover {
    background-color: #e6f7ff;
    color: #409eff;
  }
  &.active {
    background-color: #409eff;
    color: #fff;
  }
}
</style>