<template>
  <main class="page">
    <div class="wrap">
      <h1>Contact</h1>
      <p class="tag">Questions about a product, a download or an order? Send us a note.</p>
      <p class="notice">Downloads and receipts for digital products come from Gumroad, which also handles refunds on those orders. For paperback orders, contact Amazon customer service.</p>

      <h2>Quick answers</h2>
      <div class="card" style="margin-top:12px">
        <p><strong>Where is my download?</strong> Digital files are emailed by Gumroad right after purchase. Check your spam folder, or sign in to Gumroad with the email you used.</p>
        <p><strong>Can I print it?</strong> Yes, print it for your own use at home, at work or at a print shop.</p>
        <p><strong>When will the paperback be on Amazon?</strong> It is in Amazon review at the moment. The shop page will link to it once it is live.</p>
        <p><strong>Do you take refunds?</strong> Digital refunds go through Gumroad, and paperback returns follow Amazon's policy. See the <NuxtLink to="/terms">terms</NuxtLink>.</p>
      </div>

      <form v-if="!sent" @submit.prevent="send" style="margin-top:24px;max-width:560px">
        <div class="field"><label for="name">Name</label><input id="name" v-model="form.name" required autocomplete="name"></div>
        <div class="field"><label for="email">Email</label><input id="email" type="email" v-model="form.email" required autocomplete="email"></div>
        <div class="field"><label for="message">Message</label><textarea id="message" v-model="form.message" required></textarea></div>
        <button class="btn" type="submit" :disabled="busy">{{ busy ? 'Sending...' : 'Send message' }}</button>
        <p v-if="error" style="color:#8a2b2b">{{ error }}</p>
      </form>
      <p v-else class="notice" style="margin-top:24px">Thank you. We have your message and will reply by email.</p>
    </div>
  </main>
</template>

<script setup lang="ts">
const form = reactive({ name: '', email: '', message: '' })
const busy = ref(false)
const sent = ref(false)
const error = ref('')

async function send() {
  busy.value = true
  error.value = ''
  try {
    await $fetch('/api/contact', { method: 'POST', body: { ...form } })
    sent.value = true
  } catch {
    error.value = 'Something went wrong. Please try again in a moment.'
  } finally {
    busy.value = false
  }
}

useSeoMeta({ title: 'Contact | Ivory & Saffron', description: 'Contact Ivory & Saffron about planners, printables and orders.' })
</script>
