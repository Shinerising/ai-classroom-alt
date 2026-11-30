<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="mooc-footer">
    <div class="footer-grid">
      <div class="footer-col">
        <p class="footer-brand">三峡融媒 · 技能仓库</p>
        <p class="footer-desc">团队 AI 协同办公与开发经验知识库，像在线课程一样系统学习。</p>
      </div>
      <div class="footer-col">
        <p class="footer-label">站点</p>
        <nav class="footer-links">
          <a href="/">首页</a>
          <a href="/explore">探索文章</a>
        </nav>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-copyright">© {{ year }} 三峡融媒 · 技能仓库</p>
    </div>
  </footer>
</template>
