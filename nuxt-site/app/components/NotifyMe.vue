<template>
  <div class="actions">
    <button type="button" class="btn alt" @click="dialog?.showModal()">Notify me</button>
  </div>
  <dialog ref="dialog" class="notify" :aria-labelledby="`${id}-title`">
    <h3 :id="`${id}-title`">{{ product }}</h3>
    <form v-if="!sent" @submit.prevent="send">
      <p>Leave your details and we will tell you when it is ready.</p>
      <div class="field"><label :for="`${id}-name`">Name</label><input :id="`${id}-name`" v-model="form.name" required maxlength="200" autocomplete="name"></div>
      <div class="field"><label :for="`${id}-email`">Email</label><input :id="`${id}-email`" type="email" v-model="form.email" required maxlength="200" autocomplete="email"></div>
      <div class="field"><label :for="`${id}-phone`">Phone or WhatsApp (optional)</label><input :id="`${id}-phone`" type="tel" v-model="form.phone" maxlength="40" autocomplete="tel"></div>
      <p class="tag">We use these to tell you about this product. See our <NuxtLink to="/privacy">privacy policy</NuxtLink>.</p>
      <button class="btn" type="submit" :disabled="busy">{{ busy ? 'Sending...' : 'Notify me' }}</button>
      <p v-if="error" role="alert" style="color:#8a2b2b">{{ error }}</p>
    </form>
    <p v-else class="notice" role="status">Thank you. We will be in touch when it is ready.</p>
    <form method="dialog" class="actions"><button class="btn alt">Close</button></form>
  </dialog>
</template>

<script setup lang="ts">
const props = defineProps<{ product: string }>()
const id = useId()
const dialog = ref<HTMLDialogElement>()
const form = reactive({ name: '', email: '', phone: '' })
const busy = ref(false)
const sent = ref(false)
const error = ref('')

async function send() {
  busy.value = true
  error.value = ''
  try {
    // Reuses the contact endpoint; the Zapier workflow spots the "Notify me:" prefix and adds the lead to the sheet.
    const message = `Notify me: ${props.product}\nPhone: ${form.phone.trim()}`
    await $fetch('/api/contact', { method: 'POST', body: { name: form.name, email: form.email, message } })
    sent.value = true
  } catch {
    error.value = 'Something went wrong. Please check your email address and try again.'
  } finally {
    busy.value = false
  }
}
</script>
