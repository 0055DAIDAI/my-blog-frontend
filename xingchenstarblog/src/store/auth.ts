import { ref } from 'vue';
import request from '@/utils/request';
import type { User, LoginReq, RegisterReq } from '@/types/blog';

interface LoginResponse {
  token: string;
  user: User;
}

function loadStoredUser(): User | null {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const isLoggedIn = ref(!!localStorage.getItem('token'));
export const currentUser = ref<User | null>(loadStoredUser());
export const isAdmin = ref(currentUser.value?.role === 1);

export async function login(loginForm: LoginReq): Promise<User> {
  const data = (await request.post('/sys/login', loginForm)) as LoginResponse;
  const { token, user } = data;

  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  isLoggedIn.value = true;
  isAdmin.value = user.role === 1;
  currentUser.value = user;
  return user;
}

export async function register(registerForm: RegisterReq): Promise<void> {
  await request.post('/sys/register', registerForm);
}

export function logout(): void {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  isLoggedIn.value = false;
  isAdmin.value = false;
  currentUser.value = null;
}
