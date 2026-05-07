<template>
  <div class="article-manage">
    <div class="header-action">
      <h2 class="page-title">内容管理</h2>
      <button class="btn-primary" @click="$router.push('/admin/publish')">写新文章</button>
    </div>

    <div class="filter-bar">
      <select v-model="filterStatus" @change="fetchList">
        <option value="">全部</option>
        <option value="0">草稿</option>
        <option value="1">已发布</option>
      </select>
    </div>

    <table class="admin-table" v-loading="loading">
      <thead>
        <tr>
          <th>ID</th>
          <th>标题</th>
          <th>类型</th>
          <th>状态</th>
          <th>发布时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="article in list" :key="article.ID">
          <td>{{ article.ID }}</td>
          <td class="col-title">{{ article.Title }}</td>
          <td>{{ article.ArticleType === 2 ? '系列' : '独立' }}</td>
          <td>
            <span class="badge" :class="article.Status === 1 ? 'success' : 'warning'">
              {{ article.Status === 1 ? '已发布' : '草稿' }}
            </span>
          </td>
          <td>{{ article.PublishedAt ? new Date(article.PublishedAt).toLocaleDateString() : '-' }}</td>
          <td class="actions">
            <button class="btn-text" @click="$router.push(`/admin/publish?id=${article.ID}`)">编辑</button>
            <el-popconfirm title="确定删除该文章？" @confirm="handleDelete(article.ID)">
              <template #reference>
                <button class="btn-text danger">删除</button>
              </template>
            </el-popconfirm>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="pagination-wrapper" v-if="total > pageSize">
      <el-pagination
        background
        layout="prev, pager, next"
        :total="total"
        :page-size="pageSize"
        :current-page="page"
        @current-change="onPageChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { getAdminArticles, deleteArticle } from '@/api/article';
import type { Article } from '@/types/blog';

const list = ref<Article[]>([]);
const total = ref(0);
const page = ref(1);
const pageSize = ref(10);
const filterStatus = ref('');
const loading = ref(false);

onMounted(() => fetchList());

async function fetchList() {
  loading.value = true;
  try {
    const data: any = await getAdminArticles({
      page: page.value,
      page_size: pageSize.value,
      status: filterStatus.value
    });
    list.value = data.list || [];
    total.value = data.total || 0;
  } catch {
    ElMessage.error('获取文章列表失败');
  } finally {
    loading.value = false;
  }
}

function onPageChange(p: number) {
  page.value = p;
  fetchList();
}

async function handleDelete(id: number) {
  try {
    await deleteArticle(id);
    ElMessage.success('删除成功');
    fetchList();
  } catch {
    ElMessage.error('删除失败');
  }
}
</script>

<style scoped>
.page-title { margin-top: 0; font-size: 24px; color: var(--text-h); }
.header-action { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.btn-primary { background: var(--primary-color); color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; }

.filter-bar { margin-bottom: 16px; }
.filter-bar select { padding: 6px 12px; border: 1px solid var(--border); border-radius: 4px; background: var(--card-bg); color: var(--text-h); }

.admin-table { width: 100%; border-collapse: collapse; background: var(--card-bg); box-shadow: 0 2px 12px rgba(0,0,0,0.05); border-radius: 8px; overflow: hidden; }
.admin-table th, .admin-table td { padding: 15px; text-align: left; border-bottom: 1px solid var(--border); font-size: 14px; color: var(--text); }
.admin-table th { background: var(--bg-secondary); color: var(--text-secondary); font-weight: 500; }
.col-title { font-weight: bold; color: var(--text-h); max-width: 300px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.badge { padding: 4px 8px; border-radius: 4px; font-size: 12px; }
.badge.success { background: #f0f9eb; color: #67c23a; }
.badge.warning { background: #fdf6ec; color: #e6a23c; }
.actions button { margin-right: 10px; }
.btn-text { background: none; border: none; color: var(--primary-color); cursor: pointer; font-size: 14px; padding: 0; }
.btn-text.danger { color: #f56c6c; }

.pagination-wrapper { margin-top: 20px; display: flex; justify-content: center; }
</style>
