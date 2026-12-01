/** 本地默认封面（源文件 content/assets/_defaults/，sync 复制到 public） */
export const DEFAULT_COVERS = [
  '/assets/defaults/cover-01.jpg',
  '/assets/defaults/cover-02.jpg',
  '/assets/defaults/cover-03.jpg',
  '/assets/defaults/cover-04.jpg',
  '/assets/defaults/cover-05.jpg',
  '/assets/defaults/cover-06.jpg',
]

/** @param {string} color */
export function normalizeColor(color) {
  if (!color) return '#0b5cab'
  const cleaned = color.replace(/\\"/g, '').replace(/^["']+|["']+$/g, '')
  return /^#[0-9a-fA-F]{6}$/.test(cleaned) ? cleaned : '#0b5cab'
}

/** @param {string} date */
export function formatDate(date) {
  if (!date || date === '1970-01-01') return '日期待定'
  try {
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date))
  } catch {
    return date
  }
}

/**
 * 紧凑日期：2026.11.28。无效日期返回「日期待定」。
 * @param {string} date
 */
export function formatDateShort(date) {
  if (!date || date === '1970-01-01') return '日期待定'
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(date))
  return match ? `${match[1]}.${match[2]}.${match[3]}` : String(date)
}

/**
 * 预计阅读分钟数：中文按字、英文按词估算，代码块与图片不计入。
 * @param {string} body
 */
export function estimateReadingMinutes(body) {
  const text = String(body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/<[^>]+>/g, ' ')
  const cjk = (text.match(/[\u3400-\u9fff]/g) ?? []).length
  const words = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length
  return Math.max(1, Math.round(cjk / 420 + words / 220))
}

/**
 * 去掉不计入正文的片段：围栏代码、行内代码、图片、链接地址与 HTML 标签。
 * 链接只保留可见文字。
 * @param {string} body
 */
function proseForWordCount(body) {
  return String(body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, ' $1 ')
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
}

/**
 * 文章正文字数。汉字按字计，英文与数字按词计；标点、代码、图片和链接地址不计入。
 * @param {string} body
 */
export function countArticleWords(body) {
  const text = proseForWordCount(body)
  const cjk = (text.match(/[\u3400-\u9fff]/g) ?? []).length
  const words = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length
  return cjk + words
}

/**
 * 带千分位的字数，用于精确读数。
 * @param {number} value
 */
export function formatWordCount(value) {
  const count = Number.isFinite(value) ? Math.max(0, Math.round(value)) : 0
  return count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * 首页总字数的展示。一万及以上按「万」取整，数字用大号，「万字」用与「篇」「类」相同的小号。
 * 不足一万显示精确数字。单位由最终总数决定，动画过程中的当前值沿用同一单位。
 * @param {number} value
 * @param {number} [total]
 * @returns {{ text: string, unit: string }}
 */
export function formatWordStat(value, total = value) {
  const end = Number.isFinite(total) ? Math.max(0, total) : 0
  const current = Number.isFinite(value) ? Math.max(0, value) : 0
  if (end >= 10_000) {
    const wan = Math.round(current / 10_000)
    return { text: String(wan), unit: '万字' }
  }
  return { text: formatWordCount(current), unit: '字' }
}

/** @param {string} value */
function hashString(value) {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

/**
 * @param {{ id: string, cover?: string | null }} article
 */
export function getArticleCover(article) {
  if (article.cover) return article.cover
  return DEFAULT_COVERS[hashString(article.id) % DEFAULT_COVERS.length]
}

/** @param {string} cover */
export function isDefaultCover(cover) {
  return DEFAULT_COVERS.some((path) => cover === path)
}

/** @param {string} color */
export function categoryGradient(color) {
  const normalized = normalizeColor(color)
  return `linear-gradient(135deg, ${normalized} 0%, ${adjustColor(normalized, 40)} 100%)`
}

/** @param {string} hex @param {number} amount */
function adjustColor(hex, amount) {
  const c = hex.replace('#', '')
  const num = parseInt(c, 16)
  const r = Math.min(255, (num >> 16) + amount)
  const g = Math.min(255, ((num >> 8) & 0xff) + amount)
  const b = Math.min(255, (num & 0xff) + amount)
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}

/** @param {string} slug */
export function skillName(slug) {
  return slug.toLowerCase().replace(/[^a-z0-9-]/g, '-').slice(0, 64)
}

/** @param {string} body @param {string} slug */
export function extractImagePaths(body, slug) {
  const prefix = `/assets/${slug}/`
  const paths = new Set()
  const re = /!\[[^\]]*\]\(([^)]+)\)/g
  let match
  while ((match = re.exec(body)) !== null) {
    const src = match[1].trim()
    if (src.startsWith(prefix)) paths.add(src)
  }
  return [...paths]
}

/** @param {string} body @param {string} slug */
export function rewriteImagePathsForSkill(body, slug) {
  const prefix = `/assets/${slug}/`
  return body.replace(
    new RegExp(`!\\[([^\\]]*)\\]\\(${prefix.replace(/\//g, '\\/')}([^)]+)\\)`, 'g'),
    '![$1](assets/$2)',
  )
}

/** @param {string} value */
export function yamlQuote(value) {
  if (/[:#"'\n]/.test(value) || value.startsWith(' ') || value.endsWith(' ')) {
    return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`
  }
  return value
}
