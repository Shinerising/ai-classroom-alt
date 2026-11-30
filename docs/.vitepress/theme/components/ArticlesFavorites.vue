<script setup lang="ts">
import { computed } from 'vue'
import MoocHeader from './MoocHeader.vue'
import MoocFooter from './MoocFooter.vue'
import PageHero from './PageHero.vue'
import ArticleGrid from './ArticleGrid.vue'
import { useFavorites } from '../composables/useFavorites'

const { favoriteArticles } = useFavorites()

const list = computed(() => favoriteArticles.value)

</script>

<template>
  <div class="mooc-page">
    <MoocHeader />

    <PageHero
      kicker="我的书架 · 存在本机浏览器"
      title="我的收藏"
      desc="收藏的文章只保存在这台设备的浏览器里，换设备或清除数据后需要重新收藏。"
    >
      <span><b>{{ list.length }}</b> 篇已收藏</span>
    </PageHero>

    <section class="section section-explore">
      <div class="section-inner">
        <ArticleGrid
          :articles="list"
          empty-text="书架还是空的。读到值得反复看的文章，点一下收藏，就会出现在这里。"
          empty-link-href="/explore"
          empty-link-label="去探索文章"
        />
      </div>
    </section>

    <MoocFooter />
  </div>
</template>
