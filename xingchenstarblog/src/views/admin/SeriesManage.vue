<template>
  <div class="series-manage">
    <div class="header-action">
      <h2 class="page-title">系列管理</h2>
      <button class="btn-primary" @click="openDialog()">新建系列</button>
    </div>

    <table class="admin-table" v-loading="loading">
      <thead>
        <tr>
          <th>ID</th>
          <th>封面</th>
          <th>名称</th>
          <th>所属大类</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="s in list" :key="s.ID">
          <td>{{ s.ID }}</td>
          <td>
            <img v-if="s.Cover" :src="s.Cover" class="cover-thumb" />
            <span v-else class="no-cover">-</span>
          </td>
          <td class="col-title">{{ s.Title }}</td>
          <td>{{ categoryLabel(s.Category) }}</td>
          <td>{{ s.CreatedAt ? new Date(s.CreatedAt).toLocaleDateString() : '-' }}</td>
          <td class="actions">
            <button class="btn-text" @click="openDialog(s)">编辑</button>
            <el-popconfirm title="确定删除该系列？" @confirm="handleDelete(s.ID)">
              <template #reference>
                <button class="btn-text danger">删除</button>
              </template>
            </el-popconfirm>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 弹窗：新建/编辑系列 -->
    <el-dialog
      v-model="dialogVisible"
      :title="editingId ? '编辑系列' : '新建系列'"
      width="560px"
      :close-on-click-modal="false"
    >
      <el-form :model="form" label-position="top">
        <el-form-item label="系列名称" required>
          <el-input v-model="form.title" placeholder="输入系列名称" />
        </el-form-item>
        <el-form-item label="摘要">
          <el-input v-model="form.summary" type="textarea" :rows="2" placeholder="简要描述（可选）" />
        </el-form-item>
        <el-form-item label="封面图片URL">
          <el-input v-model="form.cover" placeholder="封面图片地址（可选）" />
        </el-form-item>
        <el-form-item label="所属大类" required>
          <el-select v-model="form.category" style="width:100%">
            <el-option :value="1" label="项目空间" />
            <el-option :value="2" label="技术探索" />
            <el-option :value="3" label="碎碎念" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="saving" @click="handleSave">
          {{ editingId ? '保存修改' : '创建系列' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { getSeriesList, createSeries, updateSeries, deleteSeries } from '@/api/series';
import type { Series } from '@/types/blog';

const list = ref<Series[]>([]);
const loading = ref(false);

const dialogVisible = ref(false);
const editingId = ref<number | null>(null);
const saving = ref(false);

const form = reactive({
  title: '',
  summary: '',
  cover: '',
  category: 2
});

const categoryLabel = (cat: number) => {
  const map: Record<number, string> = { 1: '项目空间', 2: '技术探索', 3: '碎碎念' };
  return map[cat] || '未知';
};

onMounted(() => fetchList());

async function fetchList() {
  loading.value = true;
  try {
    const data: any = await getSeriesList();
    list.value = Array.isArray(data) ? data : (data.list || []);
  } catch {
    ElMessage.error('获取系列列表失败');
  } finally {
    loading.value = false;
  }
}

function openDialog(series?: Series) {
  editingId.value = series?.ID ?? null;
  form.title = series?.Title ?? '';
  form.summary = series?.Summary ?? '';
  form.cover = series?.Cover ?? '';
  form.category = series?.Category ?? 2;
  dialogVisible.value = true;
}

async function handleSave() {
  if (!form.title) {
    ElMessage.warning('请输入系列名称');
    return;
  }

  saving.value = true;
  try {
    if (editingId.value) {
      await updateSeries(editingId.value, form);
      ElMessage.success('更新成功');
    } else {
      await createSeries(form);
      ElMessage.success('创建成功');
    }
    dialogVisible.value = false;
    fetchList();
  } catch (err: any) {
    ElMessage.error(err.message || '保存失败');
  } finally {
    saving.value = false;
  }
}

async function handleDelete(id: number) {
  try {
    await deleteSeries(id);
    ElMessage.success('删除成功');
    fetchList();
  } catch (err: any) {
    ElMessage.error(err.message || '删除失败');
  }
}
</script>

<style scoped>
.page-title { margin-top: 0; font-size: 24px; color: var(--text-h); }
.header-action { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.btn-primary { background: var(--primary-color); color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-size: 14px; }

.admin-table { width: 100%; border-collapse: collapse; background: var(--card-bg); box-shadow: 0 2px 12px rgba(0,0,0,0.05); border-radius: 8px; overflow: hidden; }
.admin-table th, .admin-table td { padding: 12px 15px; text-align: left; border-bottom: 1px solid var(--border); font-size: 14px; color: var(--text); }
.admin-table th { background: var(--bg-secondary); color: var(--text-secondary); font-weight: 500; }
.col-title { font-weight: bold; color: var(--text-h); max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cover-thumb { width: 48px; height: 32px; border-radius: 4px; object-fit: cover; }
.no-cover { color: var(--text-secondary); }
.actions button { margin-right: 10px; }
.btn-text { background: none; border: none; color: var(--primary-color); cursor: pointer; font-size: 14px; padding: 0; }
.btn-text.danger { color: #f56c6c; }
</style>
