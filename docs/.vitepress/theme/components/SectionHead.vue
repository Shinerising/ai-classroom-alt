<script setup lang="ts">
import { IconArrowRight } from '@tabler/icons-vue'

defineProps<{
  /** 章节编号，如 "01" */
  no: string
  title: string
  desc?: string
  moreHref?: string
  moreLabel?: string
}>()
</script>

<template>
  <header class="sec-head" data-reveal="up">
    <div class="sec-head-main">
      <span class="sec-no" aria-hidden="true">{{ no }}</span>
      <div class="sec-titles">
        <h2 class="sec-title">
          {{ title }}
        </h2>
        <p v-if="desc" class="sec-desc">{{ desc }}</p>
      </div>
    </div>
    <span class="sec-rule" aria-hidden="true" />
    <a v-if="moreHref" :href="moreHref" class="sec-more">
      {{ moreLabel ?? '查看全部' }}
      <IconArrowRight :size="16" :stroke="1.75" aria-hidden="true" />
    </a>
  </header>
</template>
