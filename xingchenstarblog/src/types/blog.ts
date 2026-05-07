// ==================== 用户 ====================

export interface User {
  id: number;
  username: string;
  nickname: string;
  avatar: string;
  role: number; // 0=普通用户, 1=管理员
  email?: string;
}

export interface LoginReq {
  username: string;
  password: string;
}

export interface RegisterReq {
  username: string;
  password: string;
  nickname: string;
  avatar: string;
  email: string;
  verificationCode: string;
}

// ==================== 文章 ====================

// 后端列表返回的字段为 PascalCase（Go 默认 JSON 序列化）
export interface Article {
  ID: number;
  Title: string;
  Summary: string;
  CoverImage: string;
  ArticleType: number;  // 1=独立, 2=系列
  SeriesID: number | null;
  ChapterOrder: number;
  Status: number;       // 0=草稿, 1=已发布
  ViewCount: number;
  LikeCount: number;
  IsTop: number;
  PublishedAt: string | null;
  CreatedAt: string;
  UpdatedAt: string;
  DeletedAt: string | null;
  // 详情接口才会返回以下字段
  content_md?: string;
  content_html?: string;
}

export interface ArticleListData {
  list: Article[];
  total: number;
}

// ==================== 文章请求 DTO ====================

export interface CreateArticleReq {
  title: string;
  summary: string;
  cover_image: string;
  article_type: number;
  series_id: number | null;
  content_md: string;
  content_html: string;
  status: number; // 0=草稿, 1=发布
}

export interface UpdateArticleReq {
  title?: string;
  summary?: string;
  cover_image?: string;
  content_md?: string;
  content_html?: string;
  status?: number;
}

export interface ArticleListParams {
  page?: number;
  page_size?: number;
  status?: string; // ""=全部, "0"=草稿, "1"=已发布
}

// ==================== 系列/专栏 ====================

// 后端返回的字段为 PascalCase（Go 默认 JSON 序列化）
export interface Series {
  ID: number;
  Title: string;
  Summary: string;
  Cover: string;
  Category: number;  // 1=项目空间, 2=技术探索, 3=碎碎念
  CreatedAt: string;
  UpdatedAt: string;
}

export interface CreateSeriesReq {
  title: string;
  summary: string;
  cover: string;
  category: number;
}

export interface UpdateSeriesReq {
  title?: string;
  summary?: string;
  cover?: string;
  category?: number;
}
