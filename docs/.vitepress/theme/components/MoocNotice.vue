<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { IconX } from '@tabler/icons-vue'
import { useArticles, formatDateShort } from '../composables/useArticles'

const STORAGE_KEY = 'sx-notice-dismissed'
const HIDDEN_CLASS = 'notice-off'

const { recent } = useArticles()
const items = computed(() => recent(5))
const latestId = computed(() => items.value[0]?.id ?? '')

const closing = ref(false)

onMounted(() => {
  // 已关闭，但出现了更新的文章时，重新展示
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && stored !== latestId.value) {
      document.documentElement.classList.remove(HIDDEN_CLASS)
      localStorage.removeItem(STORAGE_KEY)
    }
  } catch {
    /* 隐私模式下忽略 */
  }
})

function dismiss() {
  closing.value = true
  try {
    localStorage.setItem(STORAGE_KEY, latestId.value)
  } catch {
    /* ignore */
  }
  window.setTimeout(() => {
    document.documentElement.classList.add(HIDDEN_CLASS)
    closing.value = false
  }, 380)
}
</script>

<template>
  <div v-if="items.length" class="mooc-notice" :class="{ 'is-closing': closing }" role="region" aria-label="最近更新">
    <div class="notice-inner">
      <span class="notice-tag">
        <span class="notice-dot" aria-hidden="true" />
        新内容
      </span>

      <div class="notice-viewport">
        <ul class="notice-track">
          <li v-for="item in items" :key="item.id">
            <a :href="item.link">
              <time :datetime="item.date">{{ formatDateShort(item.date) }}</time>
              <span>{{ item.title }}</span>
            </a>
          </li>
          <!-- 复制一份实现无缝滚动，仅对读屏隐藏 -->
          <li v-for="item in items" :key="`${item.id}-dup`" aria-hidden="true">
            <a :href="item.link" tabindex="-1">
              <time :datetime="item.date">{{ formatDateShort(item.date) }}</time>
              <span>{{ item.title }}</span>
            </a>
          </li>
        </ul>
      </div>

      <button type="button" class="notice-close" aria-label="关闭提示" @click="dismiss">
        <IconX :size="14" :stroke="2" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
