<template>
  <main class="page">
    <div class="wrap">
      <h1>Shop</h1>
      <p class="tag">Digital downloads from Gumroad, paperback copies from Amazon.</p>
      <div class="grid">
        <div v-for="p in products" :key="p.slug" class="card">
          <div class="cover">{{ p.name }}</div>
          <h3>{{ p.name }}</h3>
          <p>{{ p.summary }}</p>
          <p class="price">{{ p.price }}</p>
          <div class="actions">
            <NuxtLink :to="`/shop/${p.slug}`" class="btn alt">View details</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { products } from '~/data/products'
useSeoMeta({
  title: 'Shop | Ivory & Saffron',
  description: 'Shop planners and printables from Ivory & Saffron. Digital downloads and paperback copies.'
})
</script>
