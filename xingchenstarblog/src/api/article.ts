import request from '../utils/request'
import type { ApiResponse } from '../types/api'
import type { Article, ArticleListResponse, Category, Tag } from '../types/article'

// 获取文章列表
export const getArticles = (params?: { page?: number; pageSize?: number; categoryId?: number; tagId?: number }) => {
  return request.get<ApiResponse<ArticleListResponse>>('/articles', { params })
}

// 获取文章详情
export const getArticleById = (id: number) => {
  return request.get<ApiResponse<Article>>(`/articles/${id}`)
}

// 搜索文章
export const searchArticles = (keyword: string, params?: { page?: number; pageSize?: number }) => {
  return request.get<ApiResponse<ArticleListResponse>>('/articles/search', {
    params: { keyword, ...params }
  })
}

// 获取分类列表
export const getCategories = () => {
  return request.get<ApiResponse<Category[]>>('/categories')
}

// 获取标签列表
export const getTags = () => {
  return request.get<ApiResponse<Tag[]>>('/tags')
}
