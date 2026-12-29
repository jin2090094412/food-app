import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Profile from '../views/Profile.vue'

// 路由表：URL 路径和页面组件的对应关系
const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/profile', name: 'profile', component: Profile }
]

// 使用 hash 模式（URL 带 #），Python 静态托管 dist 时刷新子页面不会 404
const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
