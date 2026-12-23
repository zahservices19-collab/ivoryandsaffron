<template>
  <main class="page">
    <div class="wrap">
      <h1>Ivory <em style="color:var(--gold);font-style:normal">&amp;</em> Saffron</h1>
      <p class="tag">Planners &amp; printables for everyday life</p>
      <p>Calm, simple planners and printables for the things that fill your week: money, home, productivity and the seasons. Print them at home, or use the digital version on any device.</p>
      <div class="actions">
        <NuxtLink to="/shop" class="btn">Browse the shop</NuxtLink>
        <NuxtLink to="/shop/free-monthly-budget-kit" class="btn alt">Get the free kit</NuxtLink>
      </div>

      <h2>Categories</h2>
      <div class="grid">
        <div class="card"><h3>Money</h3><p>Budgets, bills and savings pages you can fill in with a pen.</p></div>
        <div class="card"><h3>Home</h3><p>Routines, chores and meal plans for a calmer house.</p></div>
        <div class="card"><h3>Productivity</h3><p>Weekly planning and focus pages for work and study.</p></div>
        <div class="card"><h3>Seasonal planning</h3><p>Calendars and themed pages for each season of the year.</p></div>
      </div>

      <h2>Featured</h2>
      <div class="grid">
        <NuxtLink v-for="p in products" :key="p.slug" :to="`/shop/${p.slug}`" class="card" style="text-decoration:none;color:inherit">
          <img class="cover" :src="`/covers/${p.slug}.jpg`" :alt="p.name" width="1280" height="720" loading="lazy">
          <h3>{{ p.name }}</h3>
          <p>{{ p.summary }}</p>
          <p class="price">{{ p.price }}</p>
        </NuxtLink>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { products } from '~/data/products'
useSeoMeta({
  title: 'Ivory & Saffron | Planners & Printables',
  description: 'Calm, simple planners and printables for everyday life: money, home, productivity and seasonal planning.'
})
</script>
