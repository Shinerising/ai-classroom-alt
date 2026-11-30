<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { IconArrowsSort, IconChevronDown } from '@tabler/icons-vue'
import type { Category } from '../composables/useArticles'
import { normalizeColor, useArticles } from '../composables/useArticles'

const props = defineProps<{
  categories: Category[]
  modelCategory: string
  modelSort: 'newest' | 'oldest'
  modelFeatured: boolean
}>()

const emit = defineEmits<{
  'update:modelCategory': [value: string]
  'update:modelSort': [value: 'newest' | 'oldest']
  'update:modelFeatured': [value: boolean]
}>()

const { articles } = useArticles()

const category = computed({
  get: () => props.modelCategory,
  set: (v) => emit('update:modelCategory', v),
})

const sort = computed({
  get: () => props.modelSort,
  set: (v) => emit('update:modelSort', v),
})

const featured = computed({
  get: () => props.modelFeatured,
  set: (v) => emit('update:modelFeatured', v),
})

const tabs = computed(() => [
  { id: 'all', label: '全部', color: '#0b5cab', count: articles.value.length },
  ...props.categories.map((cat) => ({
    id: cat.id,
    label: cat.label,
    color: normalizeColor(cat.color ?? ''),
    count: articles.value.filter((a) => a.category === cat.id).length,
  })),
])

const activeColor = computed(() => tabs.value.find((t) => t.id === category.value)?.color ?? '#0b5cab')

/* ── 滑动指示条 ── */
const tabsEl = ref<HTMLElement | null>(null)
const tabRefs = ref<HTMLElement[]>([])
const ready = ref(false)
const indicator = ref({ x: 0, w: 0 })

function measure() {
  const index = tabs.value.findIndex((t) => t.id === category.value)
  const el = tabRefs.value[index]
  if (!el) return
  indicator.value = { x: el.offsetLeft, w: el.offsetWidth }
}

let resizeObserver: ResizeObserver | null = null

onMounted(async () => {
  await nextTick()
  measure()
  // 首次测量后再开启过渡，避免指示条从 0 位置飞入
  requestAnimationFrame(() => {
    ready.value = true
  })
  if ('ResizeObserver' in window && tabsEl.value) {
    resizeObserver = new ResizeObserver(() => measure())
    resizeObserver.observe(tabsEl.value)
  }
})

onBeforeUnmount(() => resizeObserver?.disconnect())

watch(category, async () => {
  await nextTick()
  measure()
})
</script>

<template>
  <div class="filters" :style="{ '--tab-color': activeColor }">
    <div class="filters-main">
      <div
        ref="tabsEl"
        class="seg"
        :class="{ 'is-ready': ready }"
        role="tablist"
        aria-label="按分类筛选"
      >
        <span
          class="seg-indicator"
          aria-hidden="true"
          :style="{ width: `${indicator.w}px`, transform: `translateX(${indicator.x}px)` }"
        />
        <button
          v-for="(tab, index) in tabs"
          :key="tab.id"
          :ref="(el) => { if (el) tabRefs[index] = el as HTMLElement }"
          type="button"
          role="tab"
          class="seg-tab"
          :class="{ active: category === tab.id }"
          :aria-selected="category === tab.id"
          :style="{ '--tab-own': tab.color }"
          @click="category = tab.id"
        >
          {{ tab.label }}
          <span class="seg-count">{{ tab.count }}</span>
        </button>
      </div>

      <div class="filters-side">
        <button
          type="button"
          class="switch"
          role="switch"
          :aria-checked="featured"
          :class="{ 'is-on': featured }"
          @click="featured = !featured"
        >
          <span class="switch-track" aria-hidden="true"><span class="switch-thumb" /></span>
          仅看编辑推荐
        </button>

        <label class="filter-select-wrap" for="sort-filter">
          <IconArrowsSort class="filter-select-icon" :size="16" :stroke="1.75" aria-hidden="true" />
          <select id="sort-filter" v-model="sort" class="filter-select" aria-label="按时间排序">
            <option value="newest">最新发布</option>
            <option value="oldest">最早发布</option>
          </select>
          <IconChevronDown class="filter-select-chevron" :size="14" :stroke="2" aria-hidden="true" />
        </label>
      </div>
    </div>
  </div>
</template>
