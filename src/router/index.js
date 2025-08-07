import { createRouter, createWebHistory } from 'vue-router'
//import HomeView from '../views/HomeView.vue'
import Home from '../views/Home.vue'
import About from '../views/AboutView.vue'
import UserDashboard from '../views/UserDashboard.vue'

const routes = [
  // {
  //   path: '/',
  //   name: 'home',
  //   component: HomeView
  // },
  {
    path: '/about',
    name: 'about',
    component: About

    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    //component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/',
    name: 'Home',
    component: Home,
  },
  { path: '/upload', name: 'UserDashboard', component: UserDashboard },
  {path:'/promptmanager', name: 'PromptManager', component: () => import('../views/PromptManager.vue')},
  {path:'/chat', name: 'Chat', component: () => import('../views/Chatbot.vue')},
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
