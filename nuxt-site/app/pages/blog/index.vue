<template>
  <main class="page">
    <div class="wrap">
      <h1>Blog</h1>
      <p class="tag">Simple money and planning ideas, with free printables to try.</p>
      <div class="grid">
        <div class="card" v-for="post in posts" :key="post.slug">
          <h3><NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink></h3>
          <p>{{ post.summary }}</p>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { posts } from '~/data/posts'
useSeoMeta({
  title: 'Blog | Ivory & Saffron',
  ogTitle: 'Blog | Ivory & Saffron',
  description: 'Budgeting, savings and planning guides from Ivory & Saffron, with free printables to try.'
})
</script>
