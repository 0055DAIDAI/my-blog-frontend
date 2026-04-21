import { defineStore } from 'pinia'
import type { User } from '../../api/user'
// import { login as loginApi, logout as logoutApi, getUserInfo } from '../../api/user'

export const useUserStore = defineStore('user', {
  state: () => ({
    user: null as User | null,
    loading: false,
    error: null as string | null,
    isLoggedIn: false
  }),
  getters: {
    currentUser: (state) => state.user,
    isAdmin: (state) => state.user?.role === 'admin'
  },
  actions: {
    async login(_email: string, _password: string) {
      this.loading = true;
      this.error = null;
      try {
        // 模拟API请求
        await new Promise(resolve => setTimeout(resolve, 500));
        // 模拟数据
        this.user = {
          id: 1,
          name: '星尘',
          email: 'example@example.com',
          avatar: '/src/assets/images/avatar.png',
          role: 'admin'
        };
        this.isLoggedIn = true;
        localStorage.setItem('token', 'mock-token');
      } catch (error) {
        this.error = '登录失败';
        console.error(error);
      } finally {
        this.loading = false;
      }
    },
    async logout() {
      this.loading = true;
      try {
        // 模拟API请求
        await new Promise(resolve => setTimeout(resolve, 300));
        this.user = null;
        this.isLoggedIn = false;
        localStorage.removeItem('token');
      } catch (error) {
        console.error(error);
      } finally {
        this.loading = false;
      }
    },
    async fetchUserInfo() {
      this.loading = true;
      this.error = null;
      try {
        // 模拟API请求
        await new Promise(resolve => setTimeout(resolve, 300));
        // 模拟数据
        this.user = {
          id: 1,
          name: '星尘',
          email: 'example@example.com',
          avatar: '/src/assets/images/avatar.png',
          role: 'admin'
        };
        this.isLoggedIn = true;
      } catch (error) {
        this.error = '获取用户信息失败';
        console.error(error);
      } finally {
        this.loading = false;
      }
    }
  }
});