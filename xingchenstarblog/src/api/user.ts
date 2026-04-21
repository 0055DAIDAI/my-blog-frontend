import request from '../utils/request'
import type { ApiResponse } from '../types/api'

export interface User {
  id: number
  name: string
  email: string
  avatar: string
  role: string
}

export interface LoginParams {
  email: string
  password: string
}

// 用户登录
export const login = (data: LoginParams) => {
  return request.post<ApiResponse<{ token: string; user: User }>>('/auth/login', data)
}

// 用户登出
export const logout = () => {
  return request.post<ApiResponse<null>>('/auth/logout')
}

// 获取用户信息
export const getUserInfo = () => {
  return request.get<ApiResponse<User>>('/user/info')
}

// 更新用户信息
export const updateUserInfo = (data: Partial<User>) => {
  return request.put<ApiResponse<User>>('/user/info', data)
}
