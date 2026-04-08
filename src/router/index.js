import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/account',
    name: 'AccountManagement',
    component: () => import('../views/AccountManagement.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/content',
    name: 'ContentEditor',
    component: () => import('../views/ContentEditor.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/distribution',
    name: 'DistributionRecord',
    component: () => import('../views/DistributionRecord.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/statistics',
    name: 'DataStatistics',
    component: () => import('../views/DataStatistics.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/system',
    name: 'SystemSettings',
    component: () => import('../views/SystemSettings.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/tutorial',
    name: 'Tutorial',
    component: () => import('../views/tutorials/index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/tutorial/:id',
    name: 'PlatformTutorial',
    component: () => import('../views/tutorials/PlatformTutorial.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth !== false)
  const isLoggedIn = localStorage.getItem('token')
  
  if (requiresAuth && !isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router