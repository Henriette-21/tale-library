<template>
  <header>
    <nav class="navbar">
      <RouterLink to="/"><button>Home</button></RouterLink>
      <RouterLink to="/about"><button>About</button></RouterLink>
      <RouterLink to="/register"><button>Join library</button></RouterLink>
      <RouterLink to="/login"><button>Login</button></RouterLink>
      <RouterLink to="/dashboard"><button>Dashboard</button></RouterLink>
      <RouterLink to="/details"><button>Story details</button></RouterLink>
      
    </nav>
  </header>

  <main>
    <RouterView /> <!-- This is where pages appear -->
  </main>
  
</template>

<style>
.navbar { display: flex; gap: 00px; padding: 1rem; 
  text-align: center;border-radius: 09px;margin-top: 00px;
  margin-bottom: 600px;
  background-image: url(pexels-bertellifotografia-13869606.jpg);
 }
.router-link-active { font-weight: bold; color: skyblue; }

button{
  margin: 2px;
  border-radius: 09px;
  padding: 9px;
  background-color: rgb(45, 20, 1);
  color: skyblue;
}
/* Inside App.vue <style> */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 5%;
  flex-wrap: wrap; /* Allows links to drop to next line on small screens */
}

@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
  .links {
    gap: 10px;
    font-size: 0.9rem;
  }
}

</style>
<script setup lang="ts">
import { ref } from 'vue'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

// Close menu when a link is clicked
const closeMenu = () => {
  isMenuOpen.value = false
}
</script>
