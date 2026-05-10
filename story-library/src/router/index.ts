import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: () => import('../views/About.vue') },
    { path: '/contact', name: 'contact', component: () => import('../views/Contact.vue') },
    { path: '/register', name: 'register', component: () => import('../views/Registration.vue') },
    { path: '/login', name: 'login', component: () => import('../views/Login.vue') },
    { 
  path: '/story/:id', 
  name: 'story-detail', 
  component: () => import('../views/StoryDetail.vue') 
},

    // Dynamic Route for specific stories
    { path: '/profile/:username', name: 'profile', component: () => import('../views/Profile.vue') },
    
    // Nested Routes (Dashboard contains Overview and Settings)
    { 
      path: '/dashboard', 
      component: () => import('../views/Dashboard.vue'),
      children: [
        { path: '', name: 'dashboard', component: () => import('../views/Overview.vue') },
        { path: 'settings', name: 'settings', component: () => import('../views/settings.vue') }
      ]
    },
    // Custom 404 Page (Catch-all)
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFound.vue') }
  ]
})
router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('isAuthenticated') === 'true'

  // Check if the page we are going to is the Dashboard or its children
  if (to.path.startsWith('/dashboard') && !isLoggedIn) {
    // If not logged in, kick them back to the Login page
    alert('Please login to access the dashboard!')
    next('/login')
  } else {
    // Otherwise, let them through
    next()
  }
})

export default router
