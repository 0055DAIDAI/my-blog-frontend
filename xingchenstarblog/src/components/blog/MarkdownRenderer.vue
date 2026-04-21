<template>
  <div class="markdown-renderer" v-html="renderedMarkdown"></div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  markdown: string;
}>();

// 简单的Markdown渲染实现
// 注意：在实际项目中，应该使用专业的Markdown库，如marked或markdown-it
const renderedMarkdown = computed(() => {
  let html = props.markdown;
  
  // 标题
  html = html.replace(/^# (.*$)/gm, '<h1>$1</h1>');
  html = html.replace(/^## (.*$)/gm, '<h2>$1</h2>');
  html = html.replace(/^### (.*$)/gm, '<h3>$1</h3>');
  
  // 粗体和斜体
  html = html.replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\*(.*)\*/g, '<em>$1</em>');
  
  // 链接
  html = html.replace(/\[([^\]]+)\]\(([^\)]+)\)/g, '<a href="$2" target="_blank">$1</a>');
  
  // 代码块
  html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
  
  // 段落
  html = html.replace(/^(?!<h[1-6]>)([^\n]+)/gm, '<p>$1</p>');
  
  // 换行
  html = html.replace(/\n/g, '<br>');
  
  return html;
});
</script>

<style scoped>
.markdown-renderer {
  line-height: 1.6;
  color: #303133;
}

.markdown-renderer h1,
.markdown-renderer h2,
.markdown-renderer h3,
.markdown-renderer h4,
.markdown-renderer h5,
.markdown-renderer h6 {
  margin: 20px 0 10px;
  font-weight: 600;
}

.markdown-renderer h1 {
  font-size: 24px;
  border-bottom: 1px solid #e4e7ed;
  padding-bottom: 10px;
}

.markdown-renderer h2 {
  font-size: 20px;
  border-bottom: 1px solid #e4e7ed;
  padding-bottom: 8px;
}

.markdown-renderer h3 {
  font-size: 16px;
}

.markdown-renderer p {
  margin-bottom: 15px;
}

.markdown-renderer a {
  color: #409eff;
  text-decoration: none;
}

.markdown-renderer a:hover {
  text-decoration: underline;
}

.markdown-renderer pre {
  background-color: #f5f7fa;
  border-radius: 4px;
  padding: 15px;
  overflow-x: auto;
  margin-bottom: 15px;
}

.markdown-renderer pre code {
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 14px;
  color: #303133;
}

.markdown-renderer code {
  background-color: #f5f7fa;
  padding: 2px 4px;
  border-radius: 3px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 14px;
}

.markdown-renderer ul,
.markdown-renderer ol {
  margin-left: 20px;
  margin-bottom: 15px;
}

.markdown-renderer li {
  margin-bottom: 5px;
}

.markdown-renderer blockquote {
  border-left: 4px solid #409eff;
  padding-left: 15px;
  margin: 15px 0;
  color: #606266;
  background-color: #f5f7fa;
  padding: 10px 15px;
  border-radius: 0 4px 4px 0;
}
</style>