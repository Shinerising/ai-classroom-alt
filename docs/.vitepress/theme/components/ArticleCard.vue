<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { IconLock, IconArrowRight } from '@tabler/icons-vue'
import type { Article } from '../composables/useArticles'
import { formatDateShort, normalizeColor, getArticleCover } from '../composables/useArticles'

const props = defineProps<{
  article: Article
  compact?: boolean
}>()

const route = useRoute()
const coverSrc = computed(() => getArticleCover(props.article))
const color = computed(() => normalizeColor(props.article.categoryColor))
</script>

<template>
  <a
    :href="article.link"
    class="article-card"
    :class="{ 'is-active': route.path === article.link, 'is-compact': compact }"
    :style="{ '--cat-color': color }"
  >
    <div class="card-cover" :class="{ 'is-protected': article.protected }">
      <img :src="coverSrc" :alt="article.title" loading="lazy" decoding="async" />
      <span class="card-cover-bar" aria-hidden="true" />
    </div>
    <div class="card-body">
      <div class="card-kicker">
        <span class="card-category">
          <i class="card-cat-mark" aria-hidden="true" />
          {{ article.categoryLabel }}
        </span>
        <span class="card-sep" aria-hidden="true">/</span>
        <time class="card-date" :datetime="article.date">{{ formatDateShort(article.date) }}</time>
        <span v-if="article.featured || article.protected" class="card-flags">
          <span v-if="article.featured" class="card-flag" title="编辑推荐">编辑推荐</span>
          <span
            v-if="article.protected"
            class="card-lock-icon"
            aria-label="访问受限"
            title="访问受限"
          >
            <IconLock :size="14" :stroke="2" aria-hidden="true" />
          </span>
        </span>
      </div>
      <h3 class="card-title"><span>{{ article.title }}</span></h3>
      <p v-if="!compact" class="card-desc">{{ article.description }}</p>
      <div class="card-foot">
        <span v-if="article.readingMinutes" class="card-read">{{ article.readingMinutes }} 分钟阅读</span>
        <span class="card-go" aria-hidden="true">
          阅读
          <IconArrowRight :size="14" :stroke="2" />
        </span>
      </div>
    </div>
  </a>
</template>
