<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = ref({ username: '', email: '', password: '' })
const handleRegister = () => {
  console.log('Registering:', form.value)
  router.push('/login')
}
</script>

<template>
  <form @submit.prevent="handleRegister">
    <input v-model="form.username" placeholder="Username" required />
    <input v-model="form.email" type="email" placeholder="Email" required />
    <input v-model="form.password" type="password" placeholder="Password" required />
    <button type="submit">Create Account</button>
  </form>
</template>


<style scoped>
form { 
  display: flex; 
  flex-direction: column; 
  gap: 10px; 
  max-width: 300px; 
  margin: 40px auto; 
}
input, button { 
  padding: 10px; 
  border-radius: 4px;
  border: 1px solid #ccc;
}
button {
  background-color: #42b983;
  color: white;
  cursor: pointer;
}
</style>
