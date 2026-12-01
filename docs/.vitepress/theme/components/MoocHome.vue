<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-vue'

import MoocHeader from './MoocHeader.vue'
import MoocFooter from './MoocFooter.vue'
import ArticleGrid from './ArticleGrid.vue'
import CategoryIcon from './CategoryIcon.vue'
import LatestSpotlight from './LatestSpotlight.vue'
import SectionHead from './SectionHead.vue'
import { useArticles, formatDateShort, formatWordCount, formatWordStat, normalizeColor } from '../composables/useArticles'
import type { Article } from '../composables/useArticles'
import { useCountUp } from '../composables/useReveal'

const LATEST_COUNT = 3
const FEATURED_COUNT = 8
const CHANGELOG_COUNT = 6

const { articles, categories, recent, byCategory } = useArticles()
const latestArticles = recent(LATEST_COUNT)
const excludeIds = latestArticles.map((a) => a.id)

/** 编辑精选：推荐文章优先，每次访问随机排序 */
function pickFeatured(shuffle: boolean): Article[] {
  const pool = articles.value.filter((a) => !excludeIds.includes(a.id))
  const base = [...pool].sort((a, b) => b.date.localeCompare(a.date))
  if (shuffle) {
    for (let i = base.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[base[i], base[j]] = [base[j], base[i]]
    }
  }
  const featured = base.filter((a) => a.featured)
  const rest = base.filter((a) => !a.featured)
  return [...featured, ...rest].slice(0, FEATURED_COUNT)
}

const featuredArticles = ref<Article[]>(pickFeatured(false))
onMounted(() => {
  featuredArticles.value = pickFeatured(true)
})

const changelog = computed(() => recent(CHANGELOG_COUNT))

const topics = computed(() =>
  categories.value.map((cat, index) => {
    const list = byCategory(cat.id).sort((a, b) => b.date.localeCompare(a.date))
    return {
      ...cat,
      no: String(index + 1).padStart(2, '0'),
      color: normalizeColor(cat.color ?? ''),
      count: list.length,
      latest: list[0],
    }
  }),
)

const tagCount = computed(() => new Set(articles.value.flatMap((a) => a.tags ?? [])).size)

const totalWords = computed(() =>
  articles.value.reduce((sum, article) => sum + (article.wordCount ?? 0), 0),
)
const statArticles = useCountUp(() => articles.value.length)
const statCategories = useCountUp(() => categories.value.length, 900)
const statTags = useCountUp(() => tagCount.value, 1600)
const statWords = useCountUp(() => totalWords.value, 1800)
const wordStat = computed(() => formatWordStat(statWords.value, totalWords.value))
const wordCountLabel = computed(() => `${formatWordCount(totalWords.value)} 字`)

</script>

<template>
  <div class="mooc-page">
    <MoocHeader />

    <section class="hero">
      <div class="hero-media" aria-hidden="true">
        <img
          class="hero-bg"
          src="/hero/home-hero-bg.jpg"
          alt=""
          width="2400"
          height="1595"
          fetchpriority="high"
          decoding="async"
        />
        <span class="hero-tint" />
        <span class="hero-grid" />
      </div>

      <div class="hero-inner">
        <div class="hero-copy">
          <p class="hero-eyebrow hero-rise" style="--rise-delay: 60ms">
            <span class="eyebrow-dot" aria-hidden="true" />
            团队实战沉淀 · 编辑审校发布
          </p>
          <h1 class="hero-title">
            <span class="hero-line"><span style="--line-delay: 140ms">把每一次 <em>AI 实践</em>，</span></span>
            <span class="hero-line"><span style="--line-delay: 260ms">沉淀为团队的能力</span></span>
          </h1>
          <p class="hero-subtitle hero-rise" style="--rise-delay: 460ms">
            一线同事写下的 AI 工具用法、协同流程、Prompt 模板与项目复盘。每篇经过编辑审校，读完就能照着用。
          </p>
          <div class="hero-actions hero-rise" style="--rise-delay: 580ms">
            <a href="/explore" class="btn btn-primary">
              开始探索
              <IconArrowRight :size="16" :stroke="2" aria-hidden="true" />
            </a>
            <a href="#latest" class="btn btn-ghost">查看最近更新</a>
          </div>
        </div>

        <dl class="hero-stats hero-rise" style="--rise-delay: 420ms" aria-label="站点概览">
          <div class="stat">
            <dt>已收录文章</dt>
            <dd><b>{{ statArticles }}</b><span>篇</span></dd>
          </div>
          <div class="stat">
            <dt>覆盖主题</dt>
            <dd><b>{{ statCategories }}</b><span>类</span></dd>
          </div>
          <div class="stat">
            <dt>知识标签</dt>
            <dd><b>{{ statTags }}</b><span>个</span></dd>
          </div>
          <div class="stat">
            <dt>文章总字数</dt>
            <dd :aria-label="wordCountLabel" :title="wordCountLabel">
              <b>{{ wordStat.text }}</b><span>{{ wordStat.unit }}</span>
            </dd>
          </div>
        </dl>
      </div>

    </section>

    <section v-if="latestArticles.length" id="latest" class="section section-latest">
      <div class="section-inner">
        <SectionHead
          no="01"
          title="最近更新"
          desc="刚刚发布的实践，按日期排序"
          more-href="/explore"
        />
        <LatestSpotlight :articles="latestArticles" />
      </div>
    </section>

    <section class="section section-featured">
      <div class="section-inner">
        <SectionHead
          no="02"
          title="编辑精选"
          desc="编辑部推荐优先，每次访问换一批"
          more-href="/explore"
        />
        <ArticleGrid :articles="featuredArticles" empty-text="暂无文章" />
      </div>
    </section>

    <section class="section section-topics">
      <div class="section-inner">
        <SectionHead
          no="03"
          title="主题索引"
          desc="按你要解决的问题，选一个方向读下去"
          more-href="/explore"
          more-label="全部主题"
        />
        <div class="topic-grid">
          <a
            v-for="(topic, index) in topics"
            :key="topic.id"
            :href="`/explore?category=${topic.id}`"
            class="topic-card"
            :style="{ '--cat-color': topic.color, '--reveal-delay': `${index * 80}ms` }"
            data-reveal="up"
          >
            <span class="topic-badge" aria-hidden="true">{{ topic.no }}</span>
            <div class="topic-main">
              <div class="topic-title-row">
                <h3>{{ topic.label }}</h3>
                <span class="topic-count"><b>{{ topic.count }}</b> 篇</span>
              </div>
              <p class="topic-desc">{{ topic.description }}</p>
              <p v-if="topic.latest" class="topic-latest">
                <span class="topic-latest-tag">最新</span>
                <span class="topic-latest-title">{{ topic.latest.title }}</span>
              </p>
            </div>
            <span class="topic-icon" aria-hidden="true">
              <CategoryIcon :category-id="topic.id" :size="22" :stroke="1.5" />
            </span>
            <IconArrowUpRight class="topic-arrow" :size="20" :stroke="1.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    <section class="section section-changelog">
      <div class="section-inner">
        <SectionHead
          no="04"
          title="更新日志"
          desc="最近入库的文章一览"
          more-href="/explore"
        />
        <ul class="changelog">
          <li
            v-for="(item, index) in changelog"
            :key="item.id"
            :style="{ '--reveal-delay': `${index * 50}ms`, '--cat-color': normalizeColor(item.categoryColor) }"
            data-reveal="up"
          >
            <a :href="item.link" class="changelog-row">
              <time class="changelog-date" :datetime="item.date">{{ formatDateShort(item.date) }}</time>
              <span class="changelog-title">{{ item.title }}</span>
              <span class="changelog-cat"><i aria-hidden="true" />{{ item.categoryLabel }}</span>
              <span class="changelog-read">{{ item.readingMinutes ?? 5 }} 分钟阅读</span>
              <span class="changelog-go" aria-hidden="true">
                阅读
                <IconArrowRight :size="14" :stroke="2" />
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>


    <MoocFooter />
  </div>
</template>
