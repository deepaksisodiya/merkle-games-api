// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/test-utils/module', '@nuxt/image'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
   runtimeConfig: {
    public: {
      apiBase: 'http://localhost:8000',
    },
  }
})
