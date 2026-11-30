<script setup lang="ts">
import { computed } from 'vue'
import { useArticles } from '../composables/useArticles'

const year = new Date().getFullYear()
const { categories } = useArticles()
const topics = computed(() => categories.value)
</script>

<template>
  <footer class="mooc-footer">
    <div class="footer-grid">
      <div class="footer-col footer-brand-col">
        <p class="footer-brand">三峡融媒 · 技能仓库</p>
        <p class="footer-desc">
          三峡融媒 AI 实践知识库。由一线同事撰写，经编辑审校后发布。
        </p>
      </div>

      <div class="footer-col">
        <p class="footer-label">站点</p>
        <nav class="footer-links" aria-label="站点导航">
          <a href="/">首页</a>
          <a href="/explore">探索文章</a>
          <a href="/favorites">我的收藏</a>
        </nav>
      </div>

      <div class="footer-col">
        <p class="footer-label">主题</p>
        <nav class="footer-links" aria-label="主题导航">
          <a v-for="cat in topics" :key="cat.id" :href="`/explore?category=${cat.id}`">{{ cat.label }}</a>
        </nav>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="footer-copyright">© {{ year }} 三峡融媒 · 技能仓库</p>
    </div>

    <div class="footer-wordmark" aria-hidden="true">三峡融媒</div>
  </footer>
</template>
