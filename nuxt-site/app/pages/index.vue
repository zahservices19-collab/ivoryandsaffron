<template>
  <main class="page">
    <div class="wrap">
      <p class="tag">Ivory &amp; Saffron · Planners &amp; printables</p>
      <h1>Make everyday planning simpler.</h1>
      <p>Organize your money, plan meals, build mindful routines, and make Ramadan memorable for your family. Choose ready-to-print PDF planners, or explore selected Amazon paperbacks.</p>
      <div class="actions">
        <NuxtLink to="/shop" class="btn">Browse the shop</NuxtLink>
        <NuxtLink to="/shop/free-monthly-budget-kit" class="btn alt">Get the free monthly budget kit</NuxtLink>
      </div>

      <section class="seasonal-feature" aria-labelledby="ramadan-feature-heading">
        <NuxtLink to="/shop/ramadan-adventure-2027-kids" class="seasonal-image plainlink" aria-label="View My Ramadan Adventure 2027">
          <img class="cover" src="/covers/ramadan-adventure-2027-kids.jpg" alt="My Ramadan Adventure 2027 kids planner cover" width="1280" height="720">
        </NuxtLink>
        <div>
          <p class="tag">Seasonal family activity</p>
          <h2 id="ramadan-feature-heading">Make Ramadan 2027 an adventure for kids</h2>
          <p>Explore 24 printable pages of daily missions, kindness and coloring to enjoy together. Includes US Letter and A4 PDFs.</p>
          <NuxtLink to="/shop/ramadan-adventure-2027-kids" class="btn">Explore the Ramadan activity pack</NuxtLink>
        </div>
      </section>

      <h2>Find a planner for your routine</h2>
      <div class="grid four">
        <NuxtLink to="/shop/money-reset-planner-2027" class="card plainlink"><h3>Money</h3><p>Budgets, bills and savings pages you can fill in with a pen.</p></NuxtLink>
        <NuxtLink to="/shop/weekly-meal-planner" class="card plainlink"><h3>Meals</h3><p>Meal plans, grocery lists and recipe ideas.</p></NuxtLink>
        <NuxtLink to="/shop/wellness-tracker" class="card plainlink"><h3>Wellness</h3><p>Trackers for water, sleep, steps, mood and habits.</p></NuxtLink>
        <NuxtLink to="/shop/ramadan-adventure-2027-kids" class="card plainlink"><h3>Family and seasons</h3><p>Ramadan 2027 activity pages for children.</p></NuxtLink>
      </div>

      <h2>Explore our planners and free resources</h2>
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
  description: 'Printable PDF planners for budgets, meal planning, wellness habits and Ramadan 2027, plus a free monthly budget kit.',
  ogDescription: 'Printable PDF planners for budgets, meal planning, wellness habits and Ramadan 2027, plus a free monthly budget kit.'
})
</script>

<style scoped>
.seasonal-feature { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: clamp(1rem, 4vw, 2rem); margin: 2.5rem 0; padding: clamp(1rem, 3vw, 1.5rem); border: 1px solid #ded5c3; border-radius: 14px; background: #fffaf0; color: #30291e; }
.seasonal-feature .cover { display: block; width: 100%; height: auto; border-radius: 10px; }
.seasonal-feature h2 { margin: 0.35rem 0 0.65rem; }
.seasonal-feature .btn { display: inline-block; margin-top: 0.5rem; white-space: normal; }
@media (max-width: 640px) { .seasonal-feature { grid-template-columns: 1fr; } }
</style>
