<script setup lang="ts">
import { IconLock, IconArrowUpRight } from '@tabler/icons-vue'
import type { Article } from '../composables/useArticles'
import { formatDateShort, getArticleCover, normalizeColor } from '../composables/useArticles'

defineProps<{
  articles: Article[]
}>()
</script>

<template>
  <div v-if="articles.length" class="latest-spotlight" :class="`count-${Math.min(articles.length, 3)}`">
    <a
      v-for="(article, index) in articles"
      :key="article.id"
      :href="article.link"
      class="spotlight-card"
      :class="{
        'is-lead': index === 0,
        'is-protected': article.protected,
      }"
      :style="{
        '--reveal-delay': `${index * 110}ms`,
        '--cat-color': normalizeColor(article.categoryColor),
      }"
      data-reveal="up"
    >
      <img
        class="spotlight-bg"
        :src="getArticleCover(article)"
        :alt="article.title"
        :loading="index === 0 ? 'eager' : 'lazy'"
        :fetchpriority="index === 0 ? 'high' : undefined"
        decoding="async"
      />
      <span class="spotlight-shade" aria-hidden="true" />

      <div class="spotlight-top">
        <span v-if="index === 0" class="spotlight-badge">最新发布</span>
        <span v-if="article.featured" class="spotlight-badge is-featured">编辑推荐</span>
        <span
          v-if="article.protected"
          class="spotlight-lock"
          aria-label="访问受限"
          title="访问受限"
        >
          <IconLock :size="14" :stroke="2" aria-hidden="true" />
        </span>
      </div>

      <div class="spotlight-content">
        <div class="spotlight-meta-row">
          <span class="spotlight-category"><i aria-hidden="true" />{{ article.categoryLabel }}</span>
          <time class="spotlight-date" :datetime="article.date">{{ formatDateShort(article.date) }}</time>
        </div>
        <h3 class="spotlight-title"><span>{{ article.title }}</span></h3>
        <p class="spotlight-desc">{{ article.description }}</p>
      </div>

      <span class="spotlight-go" aria-hidden="true">
        <IconArrowUpRight :size="20" :stroke="1.75" />
      </span>
    </a>
  </div>
</template>
