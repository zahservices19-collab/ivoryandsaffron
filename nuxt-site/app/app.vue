<template>
  <div>
    <header class="site">
      <div class="wrap">
        <NuxtLink to="/" class="brand">Ivory <em>&amp;</em> Saffron</NuxtLink>
        <nav>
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
        <p>&copy; {{ new Date().getFullYear() }} Ivory &amp; Saffron. Planners and printables for everyday life.</p>
      </div>
    </footer>
  </div>
</template>
