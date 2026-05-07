<template>
  <div class="user-manage">
    <h2 class="page-title">读者/用户管理</h2>
    
    <table class="admin-table">
      <thead>
        <tr>
          <th>用户昵称</th>
          <th>邮箱</th>
          <th>注册时间</th>
          <th>状态</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td class="col-user">
            <img :src="user.avatar" class="avatar" />
            {{ user.name }}
          </td>
          <td>{{ user.email }}</td>
          <td>{{ user.registerDate }}</td>
          <td>
            <span class="badge" :class="user.status === 'active' ? 'success' : 'danger'">
              {{ user.status === 'active' ? '正常' : '已封禁' }}
            </span>
          </td>
          <td class="actions">
            <button class="btn-text danger" v-if="user.status === 'active'">封禁账号</button>
            <button class="btn-text success" v-else>解封</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const users = ref([
  { id: 1, name: '极客小星', email: 'star@example.com', avatar: 'https://picsum.photos/40?1', registerDate: '2026-01-10', status: 'active' },
  { id: 2, name: '黑粉007', email: 'troll@example.com', avatar: 'https://picsum.photos/40?2', registerDate: '2026-04-16', status: 'banned' }
]);
</script>

<style scoped>
/* 复用前面的 table 样式 */
.page-title { margin-top: 0; margin-bottom: 20px; font-size: 24px; color: var(--text-h); }
.admin-table { width: 100%; border-collapse: collapse; background: var(--card-bg); box-shadow: 0 2px 12px rgba(0,0,0,0.05); border-radius: 8px; overflow: hidden; }
.admin-table th, .admin-table td { padding: 15px; text-align: left; border-bottom: 1px solid var(--border); font-size: 14px; color: var(--text); }
.admin-table th { background: var(--bg-secondary); color: var(--text-secondary); font-weight: 500; }
.col-user { display: flex; align-items: center; gap: 10px; font-weight: bold; color: var(--text-h); }
.avatar { width: 30px; height: 30px; border-radius: 50%; }
.badge { padding: 4px 8px; border-radius: 4px; font-size: 12px; }
.badge.success { background: #f0f9eb; color: #67c23a; }
.badge.danger { background: #fef0f0; color: #f56c6c; }
.btn-text { background: none; border: none; cursor: pointer; font-size: 14px; }
.btn-text.danger { color: #f56c6c; }
.btn-text.success { color: #67c23a; }
</style>