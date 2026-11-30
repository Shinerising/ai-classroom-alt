import { defineConfig } from 'vitepress'
import { configureSiteMarkdown } from './markdown/configure.mjs'

export default defineConfig({
  title: '三峡融媒 · 技能仓库',
  description: '三峡融媒 AI 实践知识库：工具用法、协同流程、Prompt 模板与项目复盘，由一线同事撰写，经编辑审校发布。',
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
    [
      'script',
      {},
      // 在首屏渲染前恢复「通知条已关闭」状态，避免页面抖动
      "try{if(localStorage.getItem('sx-notice-dismissed'))document.documentElement.classList.add('notice-off')}catch(e){}",
    ],
  ],

  markdown: {
    // 代码块统一深色，与站点墨蓝色调一致
    theme: 'github-dark',
    config(md) {
      configureSiteMarkdown(md)
    },
  },

  themeConfig: {
    logo: '/favicon-32x32.png',

    search: {
      provider: 'local',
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
