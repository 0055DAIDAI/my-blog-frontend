import axios, { type AxiosInstance, type InternalAxiosRequestConfig, type AxiosResponse } from 'axios';

const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json;charset=utf-8' }
});

service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

service.interceptors.response.use(
  (response: AxiosResponse) => {
    const { code, data, message, msg } = response.data;
    const errMsg = message || msg;

    if (code === 200 || code === 0) {
      return data;
    } else {
      ElMessage.error(errMsg || '系统错误');
      return Promise.reject(new Error(errMsg || 'Error'));
    }
  },
  (error) => {
    let msg = '';
    const status = error.response?.status;
    switch (status) {
      case 401: msg = 'Token 过期，请重新登录'; break;
      case 403: msg = '拒绝访问'; break;
      case 404: msg = '请求地址错误'; break;
      case 500: msg = '服务器故障'; break;
      default: msg = '网络连接异常';
    }
    ElMessage.error(msg);
    return Promise.reject(error);
  }
);

export default service;
