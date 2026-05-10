<script setup lang="ts">
import { useRoute } from 'vue-router'
import { stories as staticStories } from '../data/stories'

// 1. Get the current route
const route = useRoute()

// 2. Get stories from localStorage (uploaded ones)
const uploadedStories = JSON.parse(localStorage.getItem('myStories') || '[]')

// 3. Combine static and uploaded stories into one list
const combinedList = [...staticStories, ...uploadedStories]

// 4. Find the story that matches the ID in the URL
// We use 'combinedList' so it looks in both the file and localStorage
const story = combinedList.find(s => s.id === Number(route.params.id))
</script>

<template>
  <div v-if="story" class="story-page">
    <h1>{{ story.title }}</h1>
    <p class="full-text">{{ story.content }}</p>
    <RouterLink to="/" class="back-link">← Back to Library</RouterLink>
  </div>
  <div v-else>
    <div class="not-found">
      <h2>Story not found!</h2>
      <RouterLink to="/">Go back to Home</RouterLink>
    </div>
  </div>

</template>

<style scoped>
.story-page { max-width: 800px; margin: 40px auto; line-height: 1.6; padding: 20px; }
.full-text { font-size: 1.2rem; white-space: pre-wrap; margin-top: 20px; }
.back-link { display: inline-block; margin-top: 30px; color: #42b983; text-decoration: none; }
.not-found { text-align: center; margin-top: 50px; }
</style>