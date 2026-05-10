<script setup lang="ts">
import { ref } from 'vue'

const messageSent = ref(false)
const submitContact = () => {
  messageSent.value = true
  setTimeout(() => messageSent.value = false, 3000)
}
</script>

<template>
  <div class="contact">
    <h1>Contact BG Tech</h1>
    <div v-if="messageSent" class="success">Thank you! Your story idea was sent.</div>
    <form @submit.prevent="submitContact" v-else>
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea placeholder="Write your story idea here..." rows="5"></textarea>
      <button type="submit">Send Message</button>
    </form>
  </div>
</template>

<style scoped>
.success { color: green; font-weight: bold; padding: 20px; }
form { display: flex; flex-direction: column; gap: 10px; max-width: 400px; }
</style>
