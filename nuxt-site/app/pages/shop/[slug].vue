<template>
  <main class="page">
    <div class="wrap" v-if="product">
      <p><NuxtLink to="/shop">&larr; Back to shop</NuxtLink></p>
      <h1>{{ product.name }}</h1>
      <p class="tag">{{ product.summary }}</p>
      <div class="actions buy">
        <span class="price">{{ product.price }}</span>
        <a v-if="product.gumroadUrl" :href="product.gumroadUrl" class="btn" target="_blank" rel="noopener">{{ product.free ? 'Get it free' : 'Buy digital copy' }}</a>
      </div>
      <img class="cover" style="max-width:640px" :src="`/covers/${product.slug}.jpg`" :alt="product.name" width="1280" height="720">
      <p v-for="(para, i) in product.description" :key="i">{{ para }}</p>

      <h2>A look inside</h2>
      <a :href="`/previews/${product.slug}.jpg`" target="_blank" rel="noopener" title="Open larger"><img class="preview" :src="`/previews/${product.slug}.jpg`" :alt="`Sample pages from ${product.name}`" width="1280" height="720" loading="lazy"></a>

      <h2>What's inside</h2>
      <ul class="plain">
        <li v-for="item in product.includes" :key="item">{{ item }}</li>
      </ul>

      <h2>Choose how to get it</h2>
      <div class="grid">
        <div class="card">
          <h3>{{ product.free ? 'Free download' : 'Digital download' }}</h3>
          <p>Instant download as a PDF from Gumroad. Print at home or use on any device.</p>
          <div class="actions">
            <a v-if="product.gumroadUrl" :href="product.gumroadUrl" class="btn" target="_blank" rel="noopener">
              {{ product.free ? 'Get it free' : 'Buy digital copy' }}
            </a>
          </div>
        </div>
        <div class="card" v-if="product.amazonUrl || product.amazonNote">
          <h3>Paperback</h3>
          <p>A printed copy, shipped by Amazon.</p>
          <p v-if="product.paperbackNote">{{ product.paperbackNote }}</p>
          <div class="actions">
            <a v-if="product.amazonUrl" :href="product.amazonUrl" class="btn" target="_blank" rel="noopener">Buy paperback on Amazon</a>
            <button v-else class="btn" disabled>Coming soon</button>
          </div>
          <p v-if="!product.amazonUrl && product.amazonNote" class="tag">{{ product.amazonNote }}</p>
          <p v-if="product.amazonUrl" class="tag">Paperback ships to selected countries on Amazon. Digital downloads from Gumroad are available worldwide.</p>
        </div>
      </div>

      <h2>You might also like</h2>
      <div class="grid">
        <NuxtLink v-for="p in related" :key="p.slug" :to="`/shop/${p.slug}`" class="card plainlink">
          <img class="cover" :src="`/covers/${p.slug}.jpg`" :alt="p.name" width="1280" height="720" loading="lazy">
          <h3>{{ p.name }}</h3>
          <p class="price">{{ p.price }}</p>
        </NuxtLink>
      </div>
    </div>
    <div class="wrap" v-else>
      <h1>Product not found</h1>
      <p><NuxtLink to="/shop">Back to shop</NuxtLink></p>
    </div>
  </main>
</template>

<script setup lang="ts">
import { getProduct, products } from '~/data/products'
const route = useRoute()
const product = computed(() => getProduct(String(route.params.slug)))
// The bundle comes first on the pages of the three products it contains.
const inBundle = ['money-reset-planner-2027', 'weekly-meal-planner', 'wellness-tracker']
const related = computed(() => {
  const slug = product.value?.slug ?? ''
  const rank = (s: string) => (s === 'planner-bundle' && inBundle.includes(slug) ? 0 : 1)
  return products.filter(p => p.slug !== slug).sort((a, b) => rank(a.slug) - rank(b.slug)).slice(0, 3)
})
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: () => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.value?.name,
      description: product.value?.summary,
      image: `${SITE}/covers/${product.value?.slug}.jpg`,
      brand: { '@type': 'Brand', name: 'Ivory & Saffron' },
      offers: {
        '@type': 'Offer',
        price: product.value?.free ? '0' : (product.value?.price.match(/[\d.]+/)?.[0] ?? '0'),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: product.value?.gumroadUrl ?? `${SITE}/shop/${String(route.params.slug)}`
      }
    })
  }]
})
useSeoMeta({
  title: () => `${product.value?.name ?? 'Product'} | Ivory & Saffron`,
  ogTitle: () => `${product.value?.name ?? 'Product'} | Ivory & Saffron`,
  description: () => product.value?.summary ?? 'Ivory & Saffron planners and printables.',
  ogDescription: () => product.value?.summary,
  ogImage: () => `${SITE}/covers/${product.value?.slug}.jpg`
})
</script>
