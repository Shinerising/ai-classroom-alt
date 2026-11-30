import { defineConfig } from 'vitepress'
import { configureSiteMarkdown } from './markdown/configure.mjs'

export default defineConfig({
  title: '三峡融媒 · 技能仓库',
  description: '团队 AI 协同办公、开发与工具使用经验知识库',
  lang: 'zh-CN',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  hostname: 'https://ai-classroom.qubitlab.cc',
  scrollOffset: { selector: '.mooc-header', padding: 16 },

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
    ['link', { rel: 'icon', href: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }],
    ['link', { rel: 'icon', href: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
  ],

  markdown: {
    config(md) {
      configureSiteMarkdown(md)
    },
  },

  themeConfig: {
    logo: '/favicon-32x32.png',

    search: {
      provider: 'local',
    },

    footer: {
      message: '三峡融媒 · 技能仓库',
      copyright: 'Copyright © 三峡融媒 · 技能仓库',
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    outline: {
      label: '阅读导航',
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium',
      },
    },
  },
})
