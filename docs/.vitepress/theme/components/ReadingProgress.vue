<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const progress = ref(0)
let ticking = false

function update() {
  const doc = document.querySelector('.vp-doc') as HTMLElement | null
  if (!doc) {
    progress.value = 0
    return
  }
  const rect = doc.getBoundingClientRect()
  const total = rect.height - window.innerHeight * 0.5
  const passed = window.innerHeight * 0.5 - rect.top
  progress.value = total <= 0 ? 0 : Math.min(1, Math.max(0, passed / total))
}

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    update()
    ticking = false
  })
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <div
    class="reading-progress"
    role="progressbar"
    aria-label="阅读进度"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="Math.round(progress * 100)"
  >
    <span class="reading-progress-bar" :style="{ transform: `scaleX(${progress})` }" />
  </div>
</template>
