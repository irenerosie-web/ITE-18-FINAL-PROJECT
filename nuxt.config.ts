// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-10-01',
  modules: ['@pinia/nuxt'],
  css: ['@/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: {
    public: {
      demoDate: '2026-10-20',
      apiBase: '/api'
    }
  },
  nitro: {
    storage: { db: { driver: 'fs', base: './.data/db' } },
    devStorage: { db: { driver: 'fs', base: './.data/db' } }
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in', duration: { enter: 650, leave: 180 } },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'MINEX – Mining Equipment Monitoring',
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/Involve-VF.woff2', crossorigin: 'anonymous' }
      ]
    }
  }
})