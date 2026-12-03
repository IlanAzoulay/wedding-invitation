// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  modules: ['@nuxtjs/i18n'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      emailjsPublicKey: '',
      emailjsServiceId: '',
      emailjsTemplateId: '',
    }
  },
  vite: {
    optimizeDeps: {
      include: [
        '@emailjs/browser',
        '@vue/devtools-core'
      ],
    },
  },
  app: {
    head: {
      meta: [
        { name: 'color-scheme', content: 'only light' },
        { property: 'og:image', content: 'https://april-et-ilan.com/preview.jpg' },
        { property: 'og:title', content: 'April & Ilan - Wedding' },
        { property: 'og:description', content: 'You are invited!' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://april-et-ilan.com/preview.jpg' },
      ]
    }
  },
  i18n: {
    defaultLocale: 'fr',
    locales: [
      { code: 'en', name: 'English', file: 'en.ts' },
      { code: 'fr', name: 'French', file: 'fr.ts' }
    ],
    compilation: {
      strictMessage: false,
    },
  }
})
