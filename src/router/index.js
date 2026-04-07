import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/account',
    name: 'account',
    component: () => import('../views/AccountManagement.vue')
  },
  {
    path: '/content',
    name: 'content',
    component: () => import('../views/ContentEditor.vue')
  },
  {
    path: '/distribution',
    name: 'distribution',
    component: () => import('../views/DistributionRecord.vue')
  },
  {
    path: '/statistics',
    name: 'statistics',
    component: () => import('../views/DataStatistics.vue')
  },
  {
    path: '/system',
    name: 'system',
    component: () => import('../views/SystemSettings.vue')
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/tutorial',
    name: 'tutorial',
    component: () => import('../views/Tutorial.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router