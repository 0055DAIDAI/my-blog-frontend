<template>
  <div class="pagination">
    <button 
      class="pagination-btn" 
      :disabled="currentPage === 1"
      @click="changePage(currentPage - 1)"
    >
      上一页
    </button>
    <span class="pagination-info">
      第 {{ currentPage }} 页，共 {{ totalPages }} 页
    </span>
    <button 
      class="pagination-btn" 
      :disabled="currentPage === totalPages"
      @click="changePage(currentPage + 1)"
    >
      下一页
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  currentPage: number;
  totalPages: number;
}>();

const emit = defineEmits<{
  (e: 'pageChange', page: number): void;
}>();

const changePage = (page: number) => {
  emit('pageChange', page);
};
</script>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px 0;
}

.pagination-btn {
  padding: 6px 12px;
  margin: 0 10px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background-color: #fff;
  cursor: pointer;
  transition: all 0.3s;
  &:hover:not(:disabled) {
    border-color: #409eff;
    color: #409eff;
  }
  &:disabled {
    cursor: not-allowed;
    color: #c0c4cc;
    border-color: #ebeef5;
  }
}

.pagination-info {
  font-size: 14px;
  color: #606266;
}
</style>