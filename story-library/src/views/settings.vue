<script setup lang="ts">
import { ref } from 'vue'

const emailNotifications = ref(true)
const publicProfile = ref(false)

const saveSettings = () => {
  alert('Settings saved successfully!')
}
import { useRouter } from 'vue-router' // Add this to your existing import

const router = useRouter() // Initialize the router

const logout = () => {
  localStorage.removeItem('isAuthenticated') // Clear the "pass"
  router.push('/login') // Send them back to login
}

</script>

<template>
  <div class="settings">
    <h2>Library Settings</h2>
    
    <div class="setting-item">
      <label>
        <input type="checkbox" v-model="emailNotifications"> 
        Email notifications for new comments
      </label>
    </div>

    <div class="setting-item">
      <label>
        <input type="checkbox" v-model="publicProfile"> 
        Make my profile public
      </label>
      <button @click="logout" class="logout-btn">Logout from Library</button>
       <button @click="saveSettings" class="save-btn">Save Changes</button>
    </div>
  </div>
  

</template>

<style scoped>
.settings { display: flex; flex-direction: column; gap: 20px; }
.setting-item { font-size: 16px; cursor: pointer; }
.save-btn { 
  width: fit-content;
  padding: 10px 20px;
  background: #333;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
.save-btn:hover { background: #555; }
.logout-btn { 
  margin-top: 20px;
  background-color: #d9534f; /* Red color */
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}
.logout-btn:hover { background-color: #c9302c; }

</style>
