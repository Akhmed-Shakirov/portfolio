export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  future: { compatibilityVersion: 4 },

  modules: [
    '@pinia/nuxt',
    '@nuxtjs/tailwindcss',
    '@vueuse/nuxt',
    '@vueuse/motion/nuxt',
    '@nuxtjs/i18n',
  ],

  i18n: {
    strategy:      'no_prefix',
    defaultLocale: 'ru',
    lazy:          true,
    langDir:       'locales/',
    locales: [
      { code: 'ru', language: 'ru-RU', file: 'ru.json', name: 'Русский' },
      { code: 'kk', language: 'kk-KZ', file: 'kk.json', name: 'Қазақша' },
      { code: 'en', language: 'en-US', file: 'en.json', name: 'English' },
    ],
    detectBrowserLanguage: {
      useCookie:      true,
      cookieKey:      'i18n_redirected',
      fallbackLocale: 'ru',
    },
  },

  tailwindcss: {
    cssPath:    '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
  },

  app: {
    head: {
      title: 'Шакиров Ахмед — Senior Frontend Team Lead',
      htmlAttrs: { lang: 'ru' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport',     content: 'width=device-width, initial-scale=1' },
        { name: 'description',  content: 'Portfolio of Ahmed Shakirov — Senior Frontend Team Lead specializing in Vue 3, Nuxt 4, cross-platform and enterprise systems.' },
        { name: 'theme-color',  content: '#050505' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel:  'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },
})
