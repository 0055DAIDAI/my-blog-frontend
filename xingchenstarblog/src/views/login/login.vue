<template>
    <LoginLayout :bgImage="loginBgImage">
        <el-card class="auth-card">
            <h2 class="auth-title">登录</h2>

            <el-form
              ref="loginFormRef"
              :model="loginForm"
              label-position="top"
              class="auth-form"
            >
                <el-form-item label="账号">
                    <el-input
                        v-model="loginForm.username"
                        placeholder="输入账号"
                        size="large"
                    />
                </el-form-item>

                <el-form-item label="密码">
                    <el-input
                        v-model="loginForm.password"
                        type="password"
                        placeholder="输入密码"
                        size="large"
                        show-password
                        @keyup.enter="handleLogin"
                    />
                </el-form-item>

                <div class="auth-actions">
                    <router-link to="/register" class="btn-register-link">
                        去注册账号？
                    </router-link>
                    <el-button type="primary" size="large" :loading="loading" @click="handleLogin" class="btn-login">
                        登 录
                    </el-button>
                </div>
            </el-form>
        </el-card>
    </LoginLayout>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import LoginLayout from '@/layouts/LoginLayout.vue';
import { login } from '@/store/auth';

const router = useRouter();
const loginBgImage = 'https://picsum.photos/1920/1080?random=2';
const loading = ref(false);

const loginForm = reactive({
    username: '',
    password: ''
});

const handleLogin = async () => {
    if (!loginForm.username || !loginForm.password) {
        ElMessage.warning('请输入账号和密码！');
        return;
    }

    loading.value = true;
    try {
        const user = await login(loginForm);
        ElMessage.success(user.role === 1 ? '最高权限确认！欢迎回来，星辰！' : '欢迎回来，星辰的守护者');
        router.push(user.role === 1 ? '/admin' : '/');
    } catch (err: any) {
        ElMessage.error(err.message || '登录失败');
    } finally {
        loading.value = false;
    }
};
</script>

<style lang="scss" scoped>
.auth-card {
    width: 100%;
    max-width: 450px;
    padding: 20px;
    border-radius: 12px;
}

.auth-title {
    font-size: 28px;
    font-weight: 700;
    margin-bottom: 30px;
    color: var(--el-text-color-primary);
    text-align: center;
}

.auth-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 30px;
}

.btn-register-link {
    color: var(--el-color-primary);
    text-decoration: none;
    font-size: 14px;
}

.btn-login {
    width: 120px;
}
</style>
