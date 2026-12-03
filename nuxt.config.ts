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
        { name: 'color-scheme', content: 'only light' }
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
