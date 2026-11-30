<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import MoocHeader from './MoocHeader.vue'
import MoocFooter from './MoocFooter.vue'
import PageHero from './PageHero.vue'
import ArticleFilters from './ArticleFilters.vue'
import ArticleGrid from './ArticleGrid.vue'
import { useArticles, formatDateShort } from '../composables/useArticles'

const { articles, categories } = useArticles()

const category = ref('all')
const sort = ref<'newest' | 'oldest'>('newest')
const featured = ref(false)

function readQuery() {
  if (typeof window === 'undefined') return
  const search = new URLSearchParams(window.location.search)
  category.value = search.get('category') ?? 'all'
  sort.value = (search.get('sort') as 'newest' | 'oldest') ?? 'newest'
  featured.value = search.get('featured') === '1'
}

onMounted(readQuery)

watch([category, sort, featured], () => {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams()
  if (category.value !== 'all') params.set('category', category.value)
  if (sort.value !== 'newest') params.set('sort', sort.value)
  if (featured.value) params.set('featured', '1')
  const qs = params.toString()
  const url = qs ? `/explore?${qs}` : '/explore'
  window.history.replaceState(null, '', url)
})

const filtered = computed(() => {
  let list = [...articles.value]
  if (category.value !== 'all') list = list.filter((a) => a.category === category.value)
  if (featured.value) list = list.filter((a) => a.featured === true)
  list.sort((a, b) =>
    sort.value === 'newest'
      ? b.date.localeCompare(a.date)
      : a.date.localeCompare(b.date),
  )
  return list
})

const lastUpdated = computed(() =>
  formatDateShort([...articles.value].sort((a, b) => b.date.localeCompare(a.date))[0]?.date ?? ''),
)

</script>

<template>
  <div class="mooc-page">
    <MoocHeader />

    <PageHero
      kicker="团队知识库 · 按需检索"
      title="全部实践"
      desc="按分类、时间与推荐筛选团队沉淀的 AI 方法，找到现在就用得上的那一篇。"
    >
      <span><b>{{ articles.length }}</b> 篇文章</span>
      <span class="meta-dot" aria-hidden="true" />
      <span><b>{{ categories.length }}</b> 个主题</span>
      <span class="meta-dot" aria-hidden="true" />
      <span>更新至 <b>{{ lastUpdated }}</b></span>
    </PageHero>

    <section class="section section-explore">
      <div class="section-inner">
        <ArticleFilters
          v-model:model-category="category"
          v-model:model-sort="sort"
          v-model:model-featured="featured"
          :categories="categories"
        />

        <div class="result-bar" aria-live="polite">
          <span class="result-count">
            当前显示 <b>{{ filtered.length }}</b> / {{ articles.length }} 篇
          </span>
        </div>

        <ArticleGrid
          :articles="filtered"
          empty-text="没有符合条件的文章，换个筛选条件试试"
          empty-link-href="/explore"
          empty-link-label="清除筛选"
        />
      </div>
    </section>

    <MoocFooter />
  </div>
</template>
