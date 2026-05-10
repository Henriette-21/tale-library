import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // This pulls in your configuration from src/router/index.ts

const app = createApp(App)

app.use(router) // This activates the router so you can use <RouterView />

app.mount('#app')
