<script setup lang="ts">
import ArticleCard from './ArticleCard.vue'
import type { Article } from '../composables/useArticles'

const {
  articles,
  emptyText,
  emptyLinkHref,
  emptyLinkLabel = '浏览全部内容',
  compact,
} = defineProps<{
  articles: Article[]
  emptyText?: string
  emptyLinkHref?: string
  emptyLinkLabel?: string
  compact?: boolean
}>()
</script>

<template>
  <div v-if="articles.length" class="article-grid" :class="{ 'is-compact': compact }">
    <ArticleCard
      v-for="(item, index) in articles"
      :key="item.id"
      :article="item"
      :compact="compact"
      data-reveal="up"
      :style="{ '--reveal-delay': `${(index % 4) * 70}ms` }"
    />
  </div>
  <div v-else class="empty-state" data-reveal="fade">
    <span class="empty-mark" aria-hidden="true">∅</span>
    <p class="empty-title">{{ emptyText ?? '没有找到匹配的文章' }}</p>
    <a v-if="emptyLinkHref" :href="emptyLinkHref" class="empty-link">{{ emptyLinkLabel }} →</a>
  </div>
</template>
