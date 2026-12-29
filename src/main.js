import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

// 把路由插件注册到 Vue 应用，然后挂载到 index.html 的 #app
createApp(App).use(router).mount('#app')
