<template>
  <main class="page">
    <article class="wrap" v-if="post">
      <p><NuxtLink to="/blog">&larr; Back to blog</NuxtLink></p>
      <h1>{{ post.title }}</h1>
      <p class="tag">{{ post.summary }}</p>
      <section v-for="section in post.sections" :key="section.heading">
        <h2>{{ section.heading }}</h2>
        <p v-for="(para, i) in section.paragraphs" :key="i">{{ para }}</p>
        <ul class="plain" v-if="section.list">
          <li v-for="item in section.list" :key="item">{{ item }}</li>
        </ul>
      </section>
      <div class="card" style="margin-top:40px" v-if="product">
        <h3>Get the planner</h3>
        <p>{{ product.summary }}</p>
        <div class="actions">
          <a :href="product.gumroadUrl ?? '/shop'" class="btn" target="_blank" rel="noopener">
            {{ product.free ? 'Get the free kit' : `See ${product.name}` }}
          </a>
          <NuxtLink :to="`/shop/${product.slug}`" class="btn alt">{{ product.amazonUrl ? 'Details and paperback' : 'Product details' }}</NuxtLink>
        </div>
      </div>
    </article>
    <div class="wrap" v-else>
      <h1>Post not found</h1>
      <p><NuxtLink to="/blog">Back to blog</NuxtLink></p>
    </div>
  </main>
</template>

<script setup lang="ts">
import { getPost } from '~/data/posts'
import { getProduct } from '~/data/products'
const route = useRoute()
const post = computed(() => getPost(String(route.params.slug)))
const product = computed(() => post.value ? getProduct(post.value.productSlug) : undefined)
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: () => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.value?.title,
      description: post.value?.summary,
      datePublished: post.value?.date,
      image: `${SITE}/covers/${post.value?.productSlug}.jpg`,
      author: { '@type': 'Organization', name: 'Ivory & Saffron' },
      publisher: { '@type': 'Organization', name: 'Ivory & Saffron' }
    })
  }]
})
useSeoMeta({
  title: () => `${post.value?.title ?? 'Post'} | Ivory & Saffron`,
  ogTitle: () => `${post.value?.title ?? 'Post'} | Ivory & Saffron`,
  description: () => post.value?.summary ?? 'Ivory & Saffron blog.',
  ogDescription: () => post.value?.summary,
  ogType: 'article',
  ogImage: () => `${SITE}/covers/${post.value?.productSlug ?? 'planner-bundle'}.jpg`
})
</script>
