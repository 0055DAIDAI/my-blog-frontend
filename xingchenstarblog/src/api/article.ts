import request from '@/utils/request';
import type { ArticleListData, CreateArticleReq, UpdateArticleReq, ArticleListParams } from '@/types/blog';

// 获取管理端文章列表
export function getAdminArticles(params?: ArticleListParams) {
  return request.get('/admin/articles', { params });
}

// 获取单篇文章详情（用于编辑回显）
export function getArticleById(id: number) {
  return request.get(`/admin/articles/${id}`);
}

// 创建文章
export function createArticle(data: CreateArticleReq) {
  return request.post('/admin/articles', data);
}

// 更新文章
export function updateArticle(id: number, data: UpdateArticleReq) {
  return request.put(`/admin/articles/${id}`, data);
}

// 删除文章
export function deleteArticle(id: number) {
  return request.delete(`/admin/articles/${id}`);
}
