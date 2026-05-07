<template>
    <LoginLayout :bgImage="registerBgImage">
        <el-card class="auth-card">
            <h2 class="auth-title">新用户注册</h2>

            <el-form
                ref="registerFormRef"
                :model="registerForm"
                :rules="rules"
                label-position="top"
                class="auth-form"
            >
                <el-form-item label="账号" prop="username">
                    <el-input v-model="registerForm.username" placeholder="输入登录账号" size="large" />
                </el-form-item>

                <el-form-item label="昵称" prop="nickname">
                    <el-input v-model="registerForm.nickname" placeholder="给起个好听的名字" size="large" />
                </el-form-item>

                <el-form-item label="邮箱" prop="email">
                    <el-input v-model="registerForm.email" placeholder="example@email.com" size="large" />
                </el-form-item>

                <el-form-item label="邮箱验证码" prop="code">
                    <div class="code-input-wrapper">
                        <el-input v-model="registerForm.code" placeholder="输入6位验证码" size="large" />
                        <el-button
                            type="primary"
                            :disabled="isSending"
                            @click="sendCode"
                            class="send-code-btn"
                        >
                            {{ isSending ? `${countdown}s 后重新获取` : '获取验证码' }}
                        </el-button>
                    </div>
                </el-form-item>

                <el-form-item label="密码" prop="password">
                    <el-input
                        v-model="registerForm.password"
                        type="password"
                        placeholder="输入密码"
                        size="large"
                        show-password
                    />
                </el-form-item>

                <el-form-item label="确认密码" prop="confirmPassword">
                    <el-input
                        v-model="registerForm.confirmPassword"
                        type="password"
                        placeholder="再次输入密码确认"
                        size="large"
                        show-password
                    />
                </el-form-item>

                <div class="auth-actions">
                    <router-link to="/login" class="btn-login-link">
                        已有账号？立即登录
                    </router-link>
                    <el-button type="primary" size="large" :loading="loading" @click="handleRegister" class="btn-register">
                        注 册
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
import { register } from '@/store/auth';

const router = useRouter();
const registerBgImage = 'https://picsum.photos/1920/1080?random=3';
const loading = ref(false);

const registerForm = reactive({
    username: '',
    nickname: '',
    email: '',
    code: '',
    password: '',
    confirmPassword: ''
});

// --- 验证码逻辑 ---
const isSending = ref(false);
const countdown = ref(60);
const sendCode = () => {
    if (!registerForm.email) {
        ElMessage.error('请先输入邮箱地址！');
        return;
    }
    isSending.value = true;
    ElMessage.success('验证码已发送至您的邮箱');

    const timer = setInterval(() => {
        countdown.value--;
        if (countdown.value <= 0) {
            clearInterval(timer);
            isSending.value = false;
            countdown.value = 60;
        }
    }, 1000);
};

// --- 表单校验规则 ---
const rules = {
    username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
    nickname: [{ required: true, message: '请输入昵称', trigger: 'blur' }],
    email: [
        { required: true, message: '请输入邮箱', trigger: 'blur' },
        { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
    ],
    code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' },
        { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
    ],
    confirmPassword: [
        { required: true, message: '请再次输入密码', trigger: 'blur' },
        {
            validator: (_rule: any, value: string, callback: any) => {
                if (value !== registerForm.password) {
                    callback(new Error('两次输入的密码不一致！'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ]
};

const handleRegister = async () => {
    loading.value = true;
    try {
        await register({
            username: registerForm.username,
            password: registerForm.password,
            nickname: registerForm.nickname,
            avatar: '',
            email: registerForm.email,
            verificationCode: registerForm.code
        });
        ElMessage.success('注册成功，欢迎加入！');
        router.push('/login');
    } catch (err: any) {
        ElMessage.error(err.message || '注册失败');
    } finally {
        loading.value = false;
    }
};
</script>

<style lang="scss" scoped>
.auth-card {
    width: 100%;
    max-width: 500px;
    padding: 20px;
    border-radius: 12px;
}

.auth-title {
    font-size: 26px;
    font-weight: 700;
    margin-bottom: 25px;
    color: var(--el-text-color-primary);
    text-align: center;
}

.code-input-wrapper {
    display: flex;
    gap: 12px;
    width: 100%;

    .send-code-btn {
        width: 140px;
    }
}

.auth-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 30px;
}

.btn-login-link {
    color: var(--el-color-primary);
    text-decoration: none;
    font-size: 14px;
}

.btn-register {
    width: 120px;
}
</style>
