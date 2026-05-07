<template>
  <div class="publish-container">
    <div class="publish-header">
      <input
        v-model="form.title"
        class="title-input"
        placeholder="输入文章标题..."
      />
      <div class="action-buttons">
        <button class="btn-draft" :disabled="saving" @click="saveDraft">存草稿</button>
        <button class="btn-publish" :disabled="saving" @click="savePublish">发布文章</button>
      </div>
    </div>

    <div class="meta-config">
      <div class="config-item">
        <label>文章类型：</label>
        <select v-model="form.article_type" @change="onArticleTypeChange">
          <option :value="1">独立文章</option>
          <option :value="2">系列文章</option>
        </select>
      </div>

      <template v-if="form.article_type === 2">
        <div class="config-item">
          <label>所属大类：</label>
          <select v-model="seriesCategory" @change="onCategoryChange">
            <option :value="0" disabled>请选择大类</option>
            <option :value="1">项目空间</option>
            <option :value="2">技术探索</option>
            <option :value="3">碎碎念</option>
          </select>
        </div>

        <div class="config-item" v-if="seriesCategory">
          <label>归属专栏：</label>
          <select v-model="form.series_id" :disabled="loadingSeriesOptions">
            <option :value="null" disabled>请选择专栏</option>
            <option v-for="s in seriesOptions" :key="s.id" :value="s.id">
              {{ s.title }}
            </option>
          </select>
          <span v-if="loadingSeriesOptions" class="loading-hint">加载中...</span>
        </div>
      </template>

      <div class="config-item">
        <label>摘要：</label>
        <input v-model="form.summary" placeholder="文章摘要（可选）" class="summary-input" />
      </div>

      <div class="config-item">
        <label>封面图URL：</label>
        <input v-model="form.cover_image" placeholder="封面图片地址（可选）" class="summary-input" />
      </div>
    </div>

    <div class="editor-wrapper">
      <MdEditor
        v-model="form.content_md"
        style="height: calc(100vh - 310px);"
        placeholder="开始书写你的星辰大海..."
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { MdEditor } from 'md-editor-v3';
import 'md-editor-v3/lib/style.css';
import { createArticle, updateArticle, getArticleById } from '@/api/article';
import { getSeriesOptions, getSeriesList } from '@/api/series';

interface SeriesOption {
  id: number;
  title: string;
}

const route = useRoute();
const router = useRouter();
const saving = ref(false);
const editId = ref<number | null>(null);

const form = reactive({
  title: '',
  article_type: 1,
  series_id: null as number | null,
  summary: '',
  cover_image: '',
  content_md: ''
});

const seriesCategory = ref<number>(0);
const seriesOptions = ref<SeriesOption[]>([]);
const loadingSeriesOptions = ref(false);

onMounted(async () => {
  const idParam = route.query.id;
  if (idParam) {
    editId.value = Number(idParam);
    try {
      const article: any = await getArticleById(editId.value);

      form.title = article.title || '';
      form.article_type = article.article_type || 1;
      form.series_id = article.series_id || null;
      form.summary = article.summary || '';
      form.cover_image = article.cover_image || '';
      form.content_md = article.content_md || '';

      // 如果是系列文章，根据 series_id 反查所属大类
      if (article.article_type === 2 && article.series_id) {
        try {
          const allSeries: any = await getSeriesList();
          const seriesList = Array.isArray(allSeries) ? allSeries : [];
          const target = seriesList.find((s: any) => s.ID === article.series_id);
          if (target) {
            seriesCategory.value = target.Category || 0;
            if (seriesCategory.value) {
              await loadSeriesOptions(seriesCategory.value);
            }
          }
        } catch { /* 忽略系列加载失败 */ }
      }
    } catch {
      ElMessage.error('加载文章数据失败');
    }
  }
});

function onArticleTypeChange() {
  // 切换为独立文章时，清空系列相关状态
  if (form.article_type !== 2) {
    seriesCategory.value = 0;
    seriesOptions.value = [];
    form.series_id = null;
  }
}

async function onCategoryChange() {
  form.series_id = null;
  seriesOptions.value = [];
  if (seriesCategory.value) {
    await loadSeriesOptions(seriesCategory.value);
  }
}

async function loadSeriesOptions(category: number) {
  loadingSeriesOptions.value = true;
  try {
    const data: any = await getSeriesOptions(category);
    seriesOptions.value = Array.isArray(data) ? data : [];
  } catch {
    ElMessage.error('获取专栏列表失败');
  } finally {
    loadingSeriesOptions.value = false;
  }
}

async function doSave(status: number) {
  if (!form.title || !form.content_md) {
    ElMessage.warning('标题和正文不能为空');
    return;
  }

  if (form.article_type === 2 && !form.series_id) {
    ElMessage.warning('系列文章必须选择一个归属专栏');
    return;
  }

  saving.value = true;
  try {
    const payload = {
      title: form.title,
      summary: form.summary,
      cover_image: form.cover_image,
      article_type: form.article_type,
      series_id: form.series_id,
      content_md: form.content_md,
      content_html: '',
      status
    };

    if (editId.value) {
      await updateArticle(editId.value, payload);
      ElMessage.success('更新成功');
    } else {
      await createArticle(payload);
      ElMessage.success(status === 1 ? '文章发布成功' : '草稿保存成功');
    }

    router.push('/admin/articles');
  } catch (err: any) {
    ElMessage.error(err.message || '操作失败');
  } finally {
    saving.value = false;
  }
}

function saveDraft() {
  doSave(0);
}

function savePublish() {
  doSave(1);
}
</script>

<style scoped>
.publish-container {
  background: var(--card-bg);
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  gap: 20px;
  border: 1px solid var(--border);
}

.publish-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.title-input {
  flex: 1;
  font-size: 24px;
  font-weight: bold;
  border: none;
  border-bottom: 2px solid var(--border);
  padding: 10px 0;
  outline: none;
  background: transparent;
  color: var(--text-h);
  transition: border-color 0.3s;
}
.title-input:focus { border-color: var(--primary-color); }

.action-buttons { display: flex; gap: 15px; }
button {
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  font-weight: 500;
  border: none;
  transition: all 0.3s;
}
button:disabled { opacity: 0.6; cursor: not-allowed; }
.btn-draft { background: var(--bg-secondary); color: var(--text); }
.btn-draft:hover:not(:disabled) { background: var(--bg-tertiary); }
.btn-publish { background: var(--primary-color); color: #fff; }
.btn-publish:hover:not(:disabled) { opacity: 0.9; }

.meta-config {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  background: var(--bg-tertiary);
  padding: 15px 20px;
  border-radius: 8px;
  align-items: center;
  border: 1px solid var(--border);
}
.config-item { display: flex; align-items: center; gap: 10px; font-size: 14px; color: var(--text); }
select { padding: 6px 12px; border: 1px solid var(--border); border-radius: 4px; outline: none; background: var(--card-bg); color: var(--text-h); }
.summary-input { padding: 6px 12px; border: 1px solid var(--border); border-radius: 4px; width: 240px; outline: none; background: var(--card-bg); color: var(--text-h); }
.loading-hint { color: var(--text-secondary); font-size: 12px; }
</style>
