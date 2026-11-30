import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * 滚动渐显。
 *
 * 用法：给元素加 `data-reveal`（可选值 up / fade / line / mask），
 * 用 `style="--reveal-delay: 120ms"` 控制错位延迟。
 *
 * 设计要点：
 * - SSR 输出的是可见状态，只有在客户端挂载后才把「首屏以下」的元素标记为 `reveal-pending`，
 *   因此无 JS、首屏内容、爬虫都不会看到空白。
 * - 之后新插入的 `[data-reveal]`（如探索页切换筛选）一律走入场动画。
 * - `prefers-reduced-motion: reduce` 下完全不介入。
 */
export function useReveal() {
  let io: IntersectionObserver | null = null
  let mo: MutationObserver | null = null

  onMounted(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const seen = new WeakSet<Element>()

    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          io?.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    const register = (el: Element, initial: boolean) => {
      if (seen.has(el)) return
      seen.add(el)
      if (initial) {
        const rect = el.getBoundingClientRect()
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) return
      }
      el.classList.add('reveal-pending')
      io?.observe(el)
    }

    const scan = (root: ParentNode, initial: boolean) => {
      if (root instanceof Element && root.hasAttribute('data-reveal')) register(root, initial)
      root.querySelectorAll('[data-reveal]').forEach((el) => register(el, initial))
    }

    scan(document, true)

    mo = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) scan(node, false)
        })
      }
    })
    mo.observe(document.getElementById('app') ?? document.body, { childList: true, subtree: true })
  })

  onBeforeUnmount(() => {
    io?.disconnect()
    mo?.disconnect()
    io = null
    mo = null
  })
}

/**
 * 数字滚动。SSR 与减少动态效果时直接返回目标值。
 */
export function useCountUp(target: () => number, duration = 1400) {
  const value = ref(target())

  onMounted(() => {
    const end = target()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || end <= 0) {
      value.value = end
      return
    }
    value.value = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 4)
      value.value = Math.round(end * eased)
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })

  return value
}
