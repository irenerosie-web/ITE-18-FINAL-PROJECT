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
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'MINEX – Mining Equipment Monitoring',
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap' }
      ]
    }
  }
})