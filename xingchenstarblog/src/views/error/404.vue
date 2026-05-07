<template>
  <div class="not-found-container">
    <div class="content">
      <h1 class="error-code">404</h1>
      <p class="error-text">糟糕，你来到了星辰的荒野...</p>
      <p class="error-desc">你要寻找的页面可能已经被吸入黑洞，或者你输入了错误的坐标。</p>
      
      <router-link to="/" class="back-btn">
        返回首页
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.not-found-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  /* 适配你之前的全局夜间模式变量 */
  background-color: var(--bg);
  color: var(--text);
  text-align: center;
  padding: 20px;
}

.error-code {
  font-size: 120px;
  font-weight: 900;
  margin: 0;
  /* 使用你的主题强调色 */
  color: var(--primary-color, #409eff); 
  letter-spacing: 5px;
  text-shadow: 0 10px 20px rgba(64, 158, 255, 0.2);
}

.error-text {
  font-size: 24px;
  font-weight: 600;
  margin: 10px 0;
  color: var(--text-h);
}

.error-desc {
  font-size: 16px;
  margin-bottom: 40px;
  color: var(--text);
  opacity: 0.8;
}

.back-btn {
  display: inline-block;
  padding: 12px 30px;
  font-size: 16px;
  font-weight: 500;
  color: #fff;
  background-color: var(--primary-color, #409eff);
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
}

.back-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(64, 158, 255, 0.4);
}
</style>