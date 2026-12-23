<template>
  <main class="page">
    <div class="wrap">
      <h1>Shop</h1>
      <p class="tag">Digital downloads from Gumroad, paperback copies from Amazon.</p>
      <div class="grid">
        <div v-for="p in products" :key="p.slug" class="card">
          <img class="cover" :src="`/covers/${p.slug}.jpg`" :alt="p.name" width="1280" height="720" loading="lazy">
          <h3>{{ p.name }}</h3>
          <p>{{ p.summary }}</p>
          <p class="price">{{ p.price }}</p>
          <div class="actions">
            <NuxtLink :to="`/shop/${p.slug}`" class="btn alt">View details</NuxtLink>
          </div>
        </div>
      </div>

      <h2>Coming next</h2>
      <div class="grid">
        <div v-for="u in upcoming" :key="u.name" class="card">
          <h3>{{ u.name }}</h3>
          <p>{{ u.summary }}</p>
          <p class="price">{{ u.price }}</p>
          <p class="tag">{{ u.target }}</p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { products, upcoming } from '~/data/products'
useSeoMeta({
  title: 'Shop | Ivory & Saffron',
  description: 'Shop planners and printables from Ivory & Saffron. Digital downloads and paperback copies.'
})
</script>
