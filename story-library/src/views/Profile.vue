
<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const username = route.params.username
</script>

<template>
  <div class="profile">
    <div class="avatar">👤</div>
    <h1>Author: {{ username }}</h1>
    <p>This is the official profile page for <strong>{{ username }}</strong> at Haven Tales.</p>
    
    <div class="stats">
      <span><strong>12</strong> Stories</span> | 
      <span><strong>450</strong> Readers</span>
    </div>
  </div>
</template>

<style scoped>
.avatar { font-size: 80px; margin-bottom: 10px; }
.stats { margin-top: 20px; font-size: 1.1rem; color: #666; }
</style>
