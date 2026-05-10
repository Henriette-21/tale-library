<script setup lang="ts">
// 1. Add this import line
import { stories } from '../data/stories'
import { ref, onMounted } from 'vue'
import { stories as staticStories } from '../data/stories'

// 1. Create a reactive list for all stories
const allStories = ref([...staticStories])

onMounted(() => {
  // 2. Grab the stories the user uploaded from localStorage
  const uploadedStories = JSON.parse(localStorage.getItem('myStories') || '[]')
  
  // 3. Combine them: static stories + user stories
  allStories.value = [...staticStories, ...uploadedStories]
})

</script>

<template>
  <div class="home">
    <h1>Welcome to Haven Tales</h1>
    <p>Discover real-life stories from our community.</p>
     <div class="home">
    <h1>Haven Tales</h1>
    <div class="story-grid">
      <!-- 4. Use the new 'allStories' list here -->
      <div v-for="story in allStories" :key="story.id" class="story-card">
        <h3>{{ story.title }}</h3>
        <p>{{ story.excerpt || story.content.substring(0, 100) + '...' }}</p>
        <RouterLink :to="'/story/' + story.id" class="read-btn">Read Full Tale</RouterLink>
      </div>
    </div>
  </div>
</div>

</template>

<style scoped>
.story-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-top: 20px; }
.story-card { padding: 15px; border: 9px solid chocolate; border-radius: 8px; transition: transform 0.2s;
  background-color: rgb(96, 41, 2);

}
.story-card:hover { transform: translateY(-5px); }
.read-btn {
  display: inline-block;
  margin-top: 10px;
  padding: 8px 16px;
  background-color: black; /* Vue Green */
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: bold;
}

.read-btn:hover {
  background-color: rgb(20, 0, 0);
}
.R{
  color: silver;

}
.R:hover{
  box-shadow: 2px solid grey;
}
/* Inside Home.vue <style> */
.story-grid {
  display: grid;
  /* 'auto-fit' automatically handles the math for you! */
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  padding: 20px;
}

@media (max-width: 480px) {
  .story-card {
    height: 300px; /* Shorter cards on small phones */
  }
}
.story-card p {
  display: -webkit-box;
  -webkit-line-clamp: 3; /* Show only 3 lines of text */
  -webkit-box-orient: vertical;  
  overflow: hidden;
  text-overflow: ellipsis; /* Adds the "..." */
  margin-bottom: 15px;
}


</style>
