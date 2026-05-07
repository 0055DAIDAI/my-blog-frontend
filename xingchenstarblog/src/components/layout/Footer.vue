<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-info">
          <h3>星辰</h3>
          <p>记录生活，分享知识</p>
        </div>
        <div class="footer-contact">
          <h4>联系我</h4>
          <p>邮箱: example@example.com</p>
          <p>GitHub: <a href="https://github.com" target="_blank">github.com</a></p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 星辰. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>

<style scoped>
.footer {
  background-color: var(--bg-secondary);
  color: var(--text);
  border-top: 1px solid var(--border);
  padding: 40px 0 20px;
  margin-top: 60px;
  transition: background-color 0.3s, color 0.3s;
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  margin-bottom: 30px;
}

.footer-info,
.footer-contact {
  flex: 1;
  min-width: 200px;
}

.footer-info h3 {
  font-size: 20px;
  margin-bottom: 10px;
  color: var(--primary-color);
}

.footer-info p {
  font-size: 14px;
  color: var(--text-secondary);
}

.footer-contact h4 {
  font-size: 16px;
  margin-bottom: 15px;
  color: var(--text-h);
}

.footer-contact p {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.footer-contact a {
  color: var(--primary-color);
  text-decoration: none;
}
.footer-contact a:hover {
  text-decoration: underline;
}

.footer-bottom {
  border-top: 1px solid var(--border);
  padding-top: 20px;
  text-align: center;
  font-size: 12px;
  color: var(--text-secondary);
}
</style>
