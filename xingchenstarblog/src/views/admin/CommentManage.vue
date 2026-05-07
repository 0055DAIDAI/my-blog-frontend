<template>
  <div class="comment-manage">
    <h2 class="page-title">互动管理 (评论审核)</h2>
    
    <div class="comment-list">
      <div v-for="comment in comments" :key="comment.id" class="comment-item">
        <div class="comment-header">
          <span class="user">{{ comment.user }}</span> 评论了 
          <span class="article">《{{ comment.articleTitle }}》</span>
          <span class="time">{{ comment.time }}</span>
        </div>
        <div class="comment-content">{{ comment.content }}</div>
        <div class="comment-actions">
          <button class="btn-text">回复</button>
          <button class="btn-text danger">删除隐藏</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const comments = ref([
  { id: 1, user: '极客小星', articleTitle: 'AI 图像生成进阶工作流', content: '博主的双重曝光教程太硬核了！受益匪浅。', time: '10分钟前' },
  { id: 2, user: '黑粉007', articleTitle: 'Nano Banana Pro 交互教程', content: '写得什么垃圾，完全看不懂。', time: '1小时前' }
]);
</script>

<style scoped>
.page-title { margin-top: 0; margin-bottom: 20px; font-size: 24px; color: var(--text-h); }
.comment-item { background: var(--card-bg); padding: 20px; border-radius: 8px; box-shadow: 0 2px 12px rgba(0,0,0,0.05); margin-bottom: 15px; border: 1px solid var(--border); }
.comment-header { font-size: 13px; color: var(--text-secondary); margin-bottom: 10px; }
.comment-header .user { font-weight: bold; color: var(--text-h); }
.comment-header .article { color: var(--primary-color); cursor: pointer; }
.comment-content { font-size: 15px; color: var(--text-h); line-height: 1.6; margin-bottom: 15px; background: var(--bg-secondary); padding: 10px; border-radius: 4px; }
.comment-actions { display: flex; gap: 15px; }
.btn-text { background: none; border: none; color: var(--primary-color); cursor: pointer; font-size: 14px; padding: 0; }
.btn-text.danger { color: #f56c6c; }
</style>