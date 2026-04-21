<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-info">
          <h3>星尘博客</h3>
          <p>记录生活，分享知识</p>
        </div>
        <div class="footer-links">
          <h4>快速链接</h4>
          <ul>
            <li><router-link to="/">首页</router-link></li>
            <li><router-link to="/category">分类</router-link></li>
            <li><router-link to="/tag">标签</router-link></li>
            <li><router-link to="/about">关于我</router-link></li>
          </ul>
        </div>
        <div class="footer-contact">
          <h4>联系我</h4>
          <p>邮箱: example@example.com</p>
          <p>GitHub: <a href="https://github.com" target="_blank">github.com</a></p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 星尘博客. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Footer component
</script>

<style scoped>
.footer {
  background-color: #303133;
  color: #fff;
  padding: 40px 0 20px;
  margin-top: 60px;
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  margin-bottom: 30px;
}

.footer-info,
.footer-links,
.footer-contact {
  flex: 1;
  min-width: 200px;
}

.footer-info h3 {
  font-size: 20px;
  margin-bottom: 10px;
  color: #409eff;
}

.footer-info p {
  font-size: 14px;
  color: #c0c4cc;
}

.footer-links h4,
.footer-contact h4 {
  font-size: 16px;
  margin-bottom: 15px;
  color: #fff;
}

.footer-links ul {
  list-style: none;
  padding: 0;
}

.footer-links li {
  margin-bottom: 10px;
}

.footer-links a {
  color: #c0c4cc;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
  &:hover {
    color: #409eff;
  }
}

.footer-contact p {
  font-size: 14px;
  color: #c0c4cc;
  margin-bottom: 10px;
}

.footer-contact a {
  color: #409eff;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
  }
}

.footer-bottom {
  border-top: 1px solid #404244;
  padding-top: 20px;
  text-align: center;
  font-size: 12px;
  color: #c0c4cc;
}
</style>