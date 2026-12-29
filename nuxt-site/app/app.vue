<template>
  <div>
    <header class="site">
      <div class="wrap">
        <NuxtLink to="/" class="brand">Ivory <em>&amp;</em> Saffron</NuxtLink>
        <nav aria-label="Main navigation">
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/shop">Shop</NuxtLink>
          <NuxtLink to="/blog">Blog</NuxtLink>
          <NuxtLink to="/about">About</NuxtLink>
          <NuxtLink to="/contact">Contact</NuxtLink>
          <NuxtLink to="/terms">Terms</NuxtLink>
        </nav>
      </div>
    </header>
    <NuxtPage />
    <footer class="site">
      <div class="wrap">
        <NuxtLink to="/shop">Shop</NuxtLink>
        <NuxtLink to="/blog">Blog</NuxtLink>
        <NuxtLink to="/about">About</NuxtLink>
        <NuxtLink to="/contact">Contact</NuxtLink>
        <NuxtLink to="/terms">Terms and conditions</NuxtLink>
        <NuxtLink to="/privacy">Privacy</NuxtLink>
        <NuxtLink to="/shop/free-monthly-budget-kit">Free budget kit</NuxtLink>
        <a href="https://www.instagram.com/ivoryandsaffron/">Instagram</a>
        <a href="https://www.facebook.com/profile.php?id=1565040280016983">Facebook</a>
        <a href="https://www.pinterest.com/ivoryandsaffron/">Pinterest</a>
        <p>&copy; {{ new Date().getFullYear() }} Ivory &amp; Saffron. Planners and printables for everyday life.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const url = () => SITE + (route.path.replace(/\/$/, '') || '/')
useHead({ link: [{ rel: 'canonical', href: url }] })
useSeoMeta({ ogUrl: url, ogSiteName: 'Ivory & Saffron', ogType: 'website', ogImage: `${SITE}/covers/planner-bundle.jpg`, twitterCard: 'summary_large_image' })
</script>
