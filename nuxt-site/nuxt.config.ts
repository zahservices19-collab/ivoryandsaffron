export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  ssr: true,
  css: ['~/assets/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Ivory & Saffron | Planners & Printables',
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'google-site-verification', content: 'xNG-dms1GNMLF-P0GZXGQhlM8xGAK9UB6xF80ThDmn4' },
        { name: 'google-site-verification', content: 'A929gSUPluYI8_KpOtL8pQ4CM0P4dBrXnNgTYG8EhJA', key: 'gsv-pages' },
        { name: 'description', content: 'Calm, simple planners and printables for everyday life: budgets, meals, wellness habits and the seasons.' }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Ivory & Saffron',
            url: 'https://ivoryandsaffron.pages.dev/',
            sameAs: ['https://ivoryandsaffron.gumroad.com', 'https://www.instagram.com/ivoryandsaffron/', 'https://www.facebook.com/profile.php?id=1565040280016983', 'https://www.pinterest.com/ivoryandsaffron/']
          })
        },
        { src: 'https://www.googletagmanager.com/gtag/js?id=G-9K4WDZHMDC', async: true },
        {
          // No ads, so ad consent is always denied; no analytics cookies in the EEA, UK and Switzerland without a consent banner.
          innerHTML: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('consent','default',{analytics_storage:'denied',region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']});gtag('js',new Date());gtag('config','G-9K4WDZHMDC');"
        },
        {
          type: 'text/javascript',
          innerHTML: '(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "zvv2bsm13g");'
        }
      ]
    }
  },
  nitro: {
    // Cloudflare Pages redirects /shop to /shop/ for folder indexes, so it gets shop.html instead.
    prerender: { crawlLinks: true, routes: ['/'], autoSubfolderIndex: !process.env.CF_PAGES }
  }
})
