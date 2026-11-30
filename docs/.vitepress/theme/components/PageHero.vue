<script setup lang="ts">
defineProps<{
  kicker: string
  title: string
  desc?: string
}>()
</script>

<template>
  <section class="page-hero">
    <span class="page-hero-grid" aria-hidden="true" />
    <div class="page-hero-inner">
      <p class="page-hero-kicker hero-rise" style="--rise-delay: 40ms">
        <span class="eyebrow-dot" aria-hidden="true" />
        {{ kicker }}
      </p>
      <h1 class="page-hero-title">
        <span class="hero-line"><span style="--line-delay: 120ms">{{ title }}</span></span>
      </h1>
      <p v-if="desc" class="page-hero-desc hero-rise" style="--rise-delay: 300ms">{{ desc }}</p>
      <div v-if="$slots.default" class="page-hero-meta hero-rise" style="--rise-delay: 420ms">
        <slot />
      </div>
    </div>
  </section>
</template>
