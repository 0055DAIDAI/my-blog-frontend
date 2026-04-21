export interface Tag {
  id: number;
  name: string;
  count?: number;
}

export interface Category {
  id: number;
  name: string;
  count?: number;
}

export interface Article {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  createdAt: string;
  updatedAt: string;
  author: string;
  views: number;
  tags: Tag[];
  category: Category;
}

export interface ArticleListResponse {
  data: Article[];
  total: number;
  page: number;
  pageSize: number;
}

export interface ArticleDetailResponse {
  data: Article;
}
