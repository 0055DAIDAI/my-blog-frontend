import request from '@/utils/request';
import type { CreateSeriesReq, UpdateSeriesReq } from '@/types/blog';

export function getSeriesList() {
  return request.get('/admin/series');
}

export function getSeriesOptions(category: number) {
  return request.get('/admin/series/options', { params: { category } });
}

export function getSeriesById(id: number) {
  return request.get(`/admin/series/${id}`);
}

export function createSeries(data: CreateSeriesReq) {
  return request.post('/admin/series', data);
}

export function updateSeries(id: number, data: UpdateSeriesReq) {
  return request.put(`/admin/series/${id}`, data);
}

export function deleteSeries(id: number) {
  return request.delete(`/admin/series/${id}`);
}
