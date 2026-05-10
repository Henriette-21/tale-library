<script setup lang="ts">
// Example data for the user's dashboard
const stats = [
  { label: 'Published Stories', count: 5 },
  { label: 'Drafts', count: 2 },
  { label: 'Total Reads', count: '1.2k' }
]

</script>

<template>
  <div class="overview">
    <h2>Account Overview</h2>
    <p>Welcome back! Here is what's happening with your stories.</p>
    
    <div class="stats-container">
      <div v-for="stat in stats" :key="stat.label" class="stat-card">
        <span class="count">{{ stat.count }}</span>
        <span class="label">{{ stat.label }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-container { display: flex; gap: 15px; margin-top: 20px; }
.stat-card { 
  background: #f9f9f9; 
  padding: 20px; 
  border-radius: 10px; 
  text-align: center;
  flex: 1;
  border: 1px solid #eee;
}
.count { display: block; font-size: 24px; font-weight: bold; color: #42b983; }
.label { font-size: 14px; color: #666; }
</style>
