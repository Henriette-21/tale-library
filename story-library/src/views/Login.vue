<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const credentials = ref({ username: '', password: '' })

const handleLogin = () => {
  // 1. Set the "pass"
  localStorage.setItem('isAuthenticated', 'true')
  
  // 2. CHANGE THIS LINE to go to the Dashboard
  router.push('/dashboard') 
}
</script>

<template>
  <form @submit.prevent="handleLogin">
    <input v-model="credentials.username" placeholder="Username" required />
    <input v-model="credentials.password" type="password" placeholder="Password" required />
    <button type="submit">Sign In</button>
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
