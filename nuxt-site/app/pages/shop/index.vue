<template>
  <main class="page">
    <div class="wrap">
      <h1>Shop</h1>
      <p class="tag">Digital downloads from Gumroad. Some titles are also paperbacks on Amazon.</p>
      <div class="grid">
        <div v-for="p in products" :key="p.slug" class="card">
          <img class="cover" :src="`/covers/${p.slug}.jpg`" :alt="p.name" width="1280" height="720" loading="lazy">
          <h2>{{ p.name }}</h2>
          <p>{{ p.summary }}</p>
          <p class="price">{{ p.price }}</p>
          <div class="actions">
            <NuxtLink :to="`/shop/${p.slug}`" class="btn alt">View details</NuxtLink>
          </div>
        </div>
      </div>

      <h2 id="coming-next">Coming next</h2>
      <div class="grid">
        <div v-for="u in upcoming" :key="u.name" class="card">
          <h3>{{ u.name }}</h3>
          <p>{{ u.summary }}</p>
          <NotifyMe :product="u.name" />
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { products, upcoming } from '~/data/products'
useSeoMeta({
  title: 'Shop Printable Planners and Trackers | Ivory & Saffron',
  ogTitle: 'Shop Printable Planners and Trackers | Ivory & Saffron',
  description: 'Shop printable budget planners, meal planners, wellness trackers and Ramadan activity pages. PDF downloads from Gumroad.',
  ogDescription: 'Shop printable budget planners, meal planners, wellness trackers and Ramadan activity pages. PDF downloads from Gumroad.'
})
</script>
