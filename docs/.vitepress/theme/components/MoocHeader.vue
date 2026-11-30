<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vitepress'
import { IconSearch, IconMenu2, IconX, IconArrowUpRight } from '@tabler/icons-vue'
import MoocSearch from './MoocSearch.vue'
import MoocNotice from './MoocNotice.vue'
import { useFavorites } from '../composables/useFavorites'

const route = useRoute()
const menuOpen = ref(false)
const scrolled = ref(false)
const searchRef = ref<InstanceType<typeof MoocSearch> | null>(null)
const { count } = useFavorites()

const navItems = computed(() => {
  const items = [
    { href: '/', label: '首页', match: (path: string) => path === '/' || path === '/index.html' },
    { href: '/explore', label: '探索文章', match: (path: string) => path.startsWith('/explore') },
  ]

  if (count.value > 0) {
    items.push({
      href: '/favorites',
      label: '我的收藏',
      match: (path: string) => path.startsWith('/favorites'),
    })
  }

  return items
})

function isActive(match: (path: string) => boolean) {
  return match(route.path)
}

function openSearch() {
  searchRef.value?.open()
  menuOpen.value = false
}

function closeMenu() {
  menuOpen.value = false
}

const isMac = computed(() => {
  if (typeof navigator === 'undefined') return true
  return /Mac|iPhone|iPad/.test(navigator.platform)
})

let ticking = false
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    scrolled.value = window.scrollY > 12
    ticking = false
  })
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.documentElement.classList.remove('menu-locked')
})

watch(menuOpen, (open) => {
  document.documentElement.classList.toggle('menu-locked', open)
})

watch(
  () => route.path,
  () => closeMenu(),
)
</script>

<template>
  <header class="mooc-header" :class="{ 'is-scrolled': scrolled, 'is-menu-open': menuOpen }">
    <div class="header-inner">
      <a href="/" class="brand" @click="closeMenu">
        <img src="/brand-title.png" alt="三峡融媒" class="brand-title" />
        <span class="brand-suffix">技能仓库</span>
      </a>

      <nav class="header-nav" aria-label="主导航">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="nav-link"
          :class="{ active: isActive(item.match) }"
          :aria-current="isActive(item.match) ? 'page' : undefined"
        >
          <span>{{ item.label }}</span>
        </a>
      </nav>

      <div class="header-actions">
        <button type="button" class="search-btn" aria-label="搜索" @click="openSearch">
          <IconSearch :size="17" :stroke="1.75" aria-hidden="true" />
          <span class="search-label">搜索知识库</span>
          <kbd class="search-kbd">{{ isMac ? '⌘' : 'Ctrl' }} K</kbd>
        </button>

        <button
          type="button"
          class="menu-toggle"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? '关闭菜单' : '打开菜单'"
          @click="menuOpen = !menuOpen"
        >
          <IconMenu2 v-if="!menuOpen" :size="22" :stroke="1.75" aria-hidden="true" />
          <IconX v-else :size="22" :stroke="1.75" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div class="header-band" aria-hidden="true">
      <svg class="header-band-notch" viewBox="0 0 120 22" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="band-fade" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stop-color="#eaf4ff" stop-opacity="0" />
            <stop offset="0.5" stop-color="#eef6ff" stop-opacity="1" />
            <stop offset="1" stop-color="#eaf4ff" stop-opacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0H8C34 0 42 4 55 14.4H65C78 4 86 0 112 0H120V14.4H0Z" fill="#fff" opacity="0" />
        <path d="M14 0C36 0 44 5 55.5 14.2H64.5C76 5 84 0 106 0Z" fill="#4db8ee" />
        <path d="M26 0C42 0 49 6 57.5 14.2H62.5C71 6 78 0 94 0Z" fill="#fff" />
        <rect x="30" y="14.2" width="60" height="7.8" fill="url(#band-fade)" />
      </svg>
    </div>

    <Transition name="mobile-nav">
      <nav v-if="menuOpen" class="mobile-nav" aria-label="移动端导航">
        <a
          v-for="(item, index) in navItems"
          :key="item.href"
          :href="item.href"
          class="mobile-nav-link"
          :class="{ active: isActive(item.match) }"
          :style="{ '--i': index }"
          @click="closeMenu"
        >
          <span class="mobile-nav-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="mobile-nav-label">{{ item.label }}</span>
          <IconArrowUpRight :size="22" :stroke="1.5" aria-hidden="true" />
        </a>
        <button
          type="button"
          class="mobile-nav-link mobile-search"
          :style="{ '--i': navItems.length }"
          @click="openSearch"
        >
          <span class="mobile-nav-index">{{ String(navItems.length + 1).padStart(2, '0') }}</span>
          <span class="mobile-nav-label">搜索内容</span>
          <IconArrowUpRight :size="22" :stroke="1.5" aria-hidden="true" />
        </button>
      </nav>
    </Transition>
  </header>

  <MoocNotice />
  <MoocSearch ref="searchRef" />
</template>
