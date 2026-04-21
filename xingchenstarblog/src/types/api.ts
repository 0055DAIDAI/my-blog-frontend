export interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface SearchParams {
  keyword: string;
  page?: number;
  pageSize?: number;
  categoryId?: number;
  tagId?: number;
}
