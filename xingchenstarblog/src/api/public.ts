import request from '@/utils/request';

// 步骤1：获取专栏卡片列表（分页 + 分类筛选）
export function getPublicSeriesList(params: { page: number; page_size: number; category: number }) {
  return request.get('/sys/series', { params });
}

// 步骤2：获取专栏下的文章目录
export function getPublicArticleList(seriesId: number) {
  return request.get('/sys/articles/list', { params: { series_id: seriesId } });
}

// 步骤3：获取文章详情正文
export function getPublicArticleDetail(articleId: number) {
  return request.get('/sys/articles/detail', { params: { article_id: articleId } });
}
