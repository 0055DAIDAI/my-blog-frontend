<template>
  <MainLayout>
    <div class="about-page">
      <div class="about-header">
        <h1>关于我</h1>
      </div>
      <div class="about-content">
        <div class="about-info">
          <div class="avatar-container">
            <img src="/src/assets/images/avatar.png" alt="头像" class="avatar">
          </div>
          <div class="personal-info">
            <h2>星尘</h2>
            <p class="bio">前端开发者，热爱技术，喜欢分享</p>
            <div class="social-links">
              <a href="https://github.com" target="_blank" class="social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0C5.373 0 0 5.373 0 12C0 16.971 3.657 21.337 8.438 23.387C9.033 23.457 9.248 23.236 9.248 23.018C9.248 22.809 9.243 22.148 9.243 21.369C6.272 21.909 5.686 19.838 5.686 19.838C5.095 18.748 4.379 18.319 4.379 18.319C3.403 17.683 4.121 17.678 4.121 17.678C5.145 17.779 5.697 18.549 5.697 18.549C6.673 19.755 7.97 19.359 8.963 19.009C9.068 18.373 9.374 17.704 9.676 17.332C7.147 17.041 4.312 16.258 4.312 11.692C4.312 10.606 4.655 9.676 5.247 8.924C5.168 8.634 4.806 7.562 5.404 6.126C5.404 6.126 6.099 5.837 7.957 7.172C8.949 6.948 10.025 6.842 11.051 6.838C12.077 6.842 13.153 6.948 14.145 7.172C15.997 5.837 16.692 6.126 16.692 6.126C17.29 7.562 16.928 8.634 16.849 8.924C17.441 9.676 17.784 10.606 17.784 11.692C17.784 16.267 14.949 17.049 12.438 17.329C12.766 17.766 13.069 18.527 13.069 19.574C13.069 20.989 13.047 22.317 13.047 23.018C13.047 23.236 13.262 23.457 13.857 23.387C18.637 21.337 22.293 16.971 22.293 12C22.293 5.373 16.92 0 10.293 0H12Z" fill="currentColor"/>
                </svg>
                GitHub
              </a>
              <a href="https://twitter.com" target="_blank" class="social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 4.01C21.39 4.41 20.72 4.76 20 5C20.88 5.41 21.62 5.87 22.25 6.41C21.58 6.15 20.83 6 20 6C18.34 6 17 6.5 15.9 7.29C15.5 7.12 15.07 7 14.63 7C13.27 7 12.1 7.82 12.1 9.09C12.1 9.32 12.12 9.55 12.16 9.78C8.38 9.59 5.11 7.86 3 4.79C2.63 5.42 2.42 6.16 2.42 6.94C2.42 8.43 3.17 9.75 4.23 10.5C3.53 10.5 2.89 10.3 2.29 10C2.29 10 2.29 10 2.29 10.03C2.29 11.85 3.66 13.37 5.44 13.72C5 13.84 4.55 13.89 4.08 13.89C3.72 13.89 3.37 13.86 3.04 13.81C3.54 15.44 5.19 16.4 7.04 16.4C5.08 17.55 2.76 17.55 2.76 17.55C2.06 17.55 1.42 17.29 0.84 16.89C2.18 18.02 3.84 18.75 5.69 18.75C14.69 18.75 18.99 10.44 18.99 4.75C18.99 4.53 18.99 4.31 18.97 4.09H22Z" fill="currentColor"/>
                </svg>
                Twitter
              </a>
              <a href="https://linkedin.com" target="_blank" class="social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 0H5C2.243 0 0 2.243 0 5V19C0 21.757 2.243 24 5 24H19C21.757 24 24 21.757 24 19V5C24 2.243 21.757 0 19 0ZM8.399 20.938H5.115V9.849H8.4V20.938ZM6.757 8.699C5.839 8.699 5.115 7.975 5.115 7.057C5.115 6.139 5.839 5.415 6.757 5.415C7.675 5.415 8.4 6.139 8.4 7.057C8.4 7.975 7.675 8.699 6.757 8.699ZM20.938 20.938H17.654V14.562C17.654 13.508 17.654 11.703 15.93 11.703C14.206 11.703 13.972 13.15 13.972 14.375V20.938H10.688V9.849H13.802V11.078H13.834C14.355 10.014 15.561 9.312 16.89 9.312C19.571 9.312 20.938 10.867 20.938 13.484V20.938Z" fill="currentColor"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div class="about-text">
          <h3>关于博客</h3>
          <p>星尘博客是一个记录生活、分享知识的个人博客网站。这里有关于前端开发、后端技术、生活感悟等内容。</p>
          <h3>技术栈</h3>
          <ul class="tech-stack">
            <li>前端: Vue 3, TypeScript, Vite</li>
            <li>状态管理: Pinia</li>
            <li>路由: Vue Router</li>
            <li>样式: SCSS</li>
            <li>HTTP请求: Axios</li>
          </ul>
          <h3>联系我</h3>
          <p>邮箱: example@example.com</p>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import MainLayout from '../../layouts/MainLayout.vue';
</script>

<style scoped>
.about-page {
  padding: 20px 0;
}

.about-header {
  margin-bottom: 30px;
}

.about-header h1 {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  color: #303133;
}

.about-content {
  background-color: #fff;
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin-bottom: 30px;
}

.about-info {
  display: flex;
  align-items: center;
  gap: 30px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}

.avatar-container {
  flex: 0 0 120px;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #f5f7fa;
}

.personal-info {
  flex: 1;
  min-width: 300px;
}

.personal-info h2 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #303133;
}

.bio {
  font-size: 14px;
  color: #606266;
  margin-bottom: 20px;
}

.social-links {
  display: flex;
  gap: 15px;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #606266;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
  &:hover {
    color: #409eff;
  }
}

.about-text h3 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 15px;
  color: #303133;
  margin-top: 30px;
}

.about-text p {
  font-size: 14px;
  color: #606266;
  line-height: 1.6;
  margin-bottom: 15px;
}

.tech-stack {
  list-style: none;
  padding: 0;
  margin-bottom: 15px;
}

.tech-stack li {
  font-size: 14px;
  color: #606266;
  margin-bottom: 10px;
  position: relative;
  padding-left: 20px;
  &::before {
    content: '•';
    position: absolute;
    left: 0;
    color: #409eff;
    font-size: 18px;
  }
}

@media (max-width: 768px) {
  .about-info {
    flex-direction: column;
    text-align: center;
  }
  
  .personal-info {
    min-width: 100%;
  }
  
  .social-links {
    justify-content: center;
  }
}
</style>