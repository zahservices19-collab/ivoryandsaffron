export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  ssr: true,
  css: ['~/assets/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Ivory & Saffron | Planners & Printables',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Calm, simple planners and printables for everyday life: money, home, productivity and seasonal planning.' }
      ]
    }
  },
  nitro: {
    prerender: { crawlLinks: true, routes: ['/'] }
  }
})
