import { computed } from 'vue'
import articlesData from '../../data/articles.json'
import {
  DEFAULT_COVERS,
  normalizeColor,
  formatDate,
  getArticleCover,
  isDefaultCover,
  categoryGradient,
  formatDateShort,
  formatWordCount,
  formatWordStat,
} from '../../../../scripts/lib/article-helpers.mjs'

export {
  DEFAULT_COVERS,
  normalizeColor,
  formatDate,
  formatDateShort,
  formatWordCount,
  formatWordStat,
  getArticleCover,
  isDefaultCover,
  categoryGradient,
}

export interface Article {
  id: string
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  category: string
  categoryLabel: string
  categoryColor: string
  link: string
  cover: string | null
  coverTone?: 'dark' | 'light'
  protected?: boolean
  featured?: boolean
  readingMinutes?: number
  wordCount?: number
}

export interface Category {
  id: string
  label: string
  color?: string
  description?: string
}

const data = articlesData as {
  categories: Category[]
  articles: Article[]
}

export function useArticles() {
  const articles = computed(() => data.articles)
  const categories = computed(() => data.categories)

  function getByLink(path: string) {
    const normalized = path
      .replace(/\.html$/, '')
      .replace(/\.md$/, '')
      .replace(/\/index$/, '')
    return data.articles.find((a) => {
      const link = a.link.replace(/^\//, '')
      return normalized === link || normalized.endsWith(`/${link}`)
    })
  }

  function poolExcluding(excludeIds?: Iterable<string>) {
    if (!excludeIds) return [...data.articles]
    const excluded = new Set(excludeIds)
    return data.articles.filter((a) => !excluded.has(a.id))
  }

  function recent(limit = 6, excludeIds?: Iterable<string>) {
    return poolExcluding(excludeIds)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, limit)
  }

  function random(limit = 6, excludeIds?: Iterable<string>) {
    const pool = poolExcluding(excludeIds)
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    return pool.slice(0, Math.min(limit, pool.length))
  }

  function byCategory(categoryId: string) {
    return data.articles.filter((a) => a.category === categoryId)
  }

  return { articles, categories, getByLink, recent, random, byCategory }
}
