<script setup lang="ts">
import { ref, onMounted } from 'vue'

// 1. Reactive variables
const title = ref('')
const content = ref('')
const isUploading = ref(false)
const editingId = ref<number | null>(null) // Tracks if we are editing
const myStories = ref<any[]>(JSON.parse(localStorage.getItem('myStories') || '[]'))

// 2. Load draft on start
onMounted(() => {
  const savedDraft = localStorage.getItem('currentDraft')
  if (savedDraft) {
    const { t, c } = JSON.parse(savedDraft)
    title.value = t
    content.value = c
  }
})

// 3. Save Draft logic
const saveDraft = () => {
  localStorage.setItem('currentDraft', JSON.stringify({ t: title.value, c: content.value }))
  alert('Draft saved!')
}

// 4. Load story into editor for editing
const editStory = (story: any) => {
  title.value = story.title
  content.value = story.content
  editingId.value = story.id
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// 5. Unified Upload & Update function
const uploadStory = () => {
  if (!title.value || !content.value) return
  
  isUploading.value = true
  
  setTimeout(() => {
    let currentList = JSON.parse(localStorage.getItem('myStories') || '[]')

    if (editingId.value) {
      // UPDATE: Find the existing story and change it
      const index = currentList.findIndex((s: any) => s.id === editingId.value)
      if (index !== -1) {
        currentList[index] = { 
          ...currentList[index], 
          title: title.value, 
          content: content.value 
        }
      }
      alert('Story Updated!')
    } else {
      // CREATE: Add a brand new story
      const newStory = {
        id: Date.now(),
        title: title.value,
        content: content.value,
        author: 'You',
        date: new Date().toLocaleDateString()
      }
      currentList.push(newStory)
      alert('Story Uploaded!')
    }

    // Save changes back to storage and update UI
    localStorage.setItem('myStories', JSON.stringify(currentList))
    myStories.value = currentList

    // Reset Form
    title.value = ''; content.value = ''; editingId.value = null;
    localStorage.removeItem('currentDraft')
    isUploading.value = false
  }, 800)
}

// 6. Delete logic
const deleteStory = (id: number) => {
  if (confirm("Are you sure?")) {
    myStories.value = myStories.value.filter((s: any) => s.id !== id)
    localStorage.setItem('myStories', JSON.stringify(myStories.value))
  }
}
</script>

<template>
  <div class="dashboard-layout">
    <nav class="sidebar">
      <h3>Library Tools</h3>
      <RouterLink to="/dashboard">Overview</RouterLink>
      <RouterLink to="/dashboard/settings">Settings</RouterLink>
    </nav>

    <section class="content">
      <!-- The Editor -->
      <div class="editor-container">
        <h2>Story Editor</h2>
        <p>Write your real-life story here. You can save it and finish it later.</p>

        <div class="form-group">
          <input v-model="title" type="text" placeholder="Enter Story Title..." class="title-input" />
        </div>

        <div class="form-group">
          <textarea v-model="content" placeholder="story discription" class="content-area"></textarea>
        </div>

        <div class="button-group">
          <button @click="saveDraft" class="draft-btn">Save Draft</button>
          <button @click="uploadStory" :disabled="!title || !content || isUploading" class="upload-btn">
            {{ isUploading ? 'Uploading...' : 'Upload Story' }}
          </button>
        </div>
      </div>

      <!-- Nested views (Overview/Settings) show here -->
      <RouterView /> 
    </section>
  </div>
  <div class="my-stories">
  <h3>Your Uploaded Stories</h3>
  <div v-for="story in myStories" :key="story.id" class="mini-card">
    <span>{{ story.title }}</span>
    <button @click="deleteStory(story.id)" class="delete-btn">Delete</button>
  </div>
</div>
<div class="my-stories">
  <h3>Manage Your Stories</h3>
  <div v-for="story in myStories" :key="story.id" class="mini-card">
    <span>{{ story.title }}</span>
    <div class="actions">
      <button @click="editStory(story)" class="edit-btn">Edit</button>
      <button @click="deleteStory(story.id)" class="delete-btn">Delete</button>
    </div>
  </div>
</div>


</template>

<style scoped>
.dashboard-layout { display: flex; gap: 20px; padding: 20px;

}
.sidebar { width: 200px; border-right: 1px solid #f4ebeb; padding-right: 20px; display: flex; flex-direction: column; gap: 10px; }

.editor-container { flex: 1; max-width: 800px; background: rgb(243, 235, 236); padding: 20px; border-radius: 8px; border: 1px solid #eee; margin-bottom: 30px; }
.form-group { margin-bottom: 15px; }

.title-input {
  width: 100%;
  padding: 12px;
  font-size: 1.2rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.content-area {
  width: 100%;
  height: 250px;
  padding: 12px;
  font-family: inherit;
  border: 1px solid #ddd;
  border-radius: 4px;
  resize: vertical;
}

.button-group { display: flex; gap: 10px; }

.draft-btn { background: #6c757d; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; }
.upload-btn { background: #42b983; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; }
.upload-btn:disabled { background: #a5d6a7; cursor: not-allowed; }
/* Inside Dashboard.vue <style> */
.dashboard-layout {
  display: flex;
  flex-direction: row; /* Default: Side by side */
}

@media (max-width: 768px) {
  .dashboard-layout {
    flex-direction: column; /* Stack sidebar on top of content */
  }
  
  .sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #ccc;
    display: flex;
    justify-content: space-around; /* Spread links across the top */
    padding: 10px;
  }
  
  .editor-container {
    width: 95%; /* Use more width on mobile */
  }
}
.delete-btn {
  background: #ff4d4d;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  margin-left: 10px;
}
.mini-card {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  border-bottom: 1px solid #eee;
}
.edit-btn {
  background: #3498db;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}

</style>
