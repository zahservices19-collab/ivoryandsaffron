<template>
  <main class="page">
    <div class="wrap">
      <h1>Ivory <em style="color:var(--gold);font-style:normal">&amp;</em> Saffron</h1>
      <p class="tag">Planners &amp; printables for everyday life</p>
      <p>Calm, simple planners and printables for money, meals, wellbeing and the seasons. Download the PDF and print it at home.</p>
      <div class="actions">
        <NuxtLink to="/shop" class="btn">Browse the shop</NuxtLink>
        <NuxtLink to="/shop/free-monthly-budget-kit" class="btn alt">Get the free kit</NuxtLink>
      </div>

      <h2>Categories</h2>
      <div class="grid">
        <NuxtLink to="/shop/money-reset-planner-2027" class="card plainlink"><h3>Money</h3><p>Budgets, bills and savings pages you can fill in with a pen.</p></NuxtLink>
        <NuxtLink to="/shop/weekly-meal-planner" class="card plainlink"><h3>Meals</h3><p>Meal plans, grocery lists and recipe ideas.</p></NuxtLink>
        <NuxtLink to="/shop/wellness-tracker" class="card plainlink"><h3>Wellbeing</h3><p>Trackers for water, sleep, steps, mood and habits.</p></NuxtLink>
        <NuxtLink to="/shop/ramadan-adventure-2027-kids" class="card plainlink"><h3>Family and seasons</h3><p>Ramadan 2027 activity pages for children.</p></NuxtLink>
      </div>

      <h2>Featured</h2>
      <div class="grid">
        <NuxtLink v-for="p in products" :key="p.slug" :to="`/shop/${p.slug}`" class="card plainlink">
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
  title: 'Printable Planners for Budgets, Meals and Habits | Ivory & Saffron',
  ogTitle: 'Printable Planners for Budgets, Meals and Habits | Ivory & Saffron',
  description: 'Printable PDF planners for budgets, meal planning, wellbeing habits and Ramadan 2027, plus a free monthly budget kit.',
  ogDescription: 'Printable PDF planners for budgets, meal planning, wellbeing habits and Ramadan 2027, plus a free monthly budget kit.'
})
</script>
