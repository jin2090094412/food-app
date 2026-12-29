<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app-shell">
    <!-- 顶部导航栏：RouterLink 点击切换页面，不刷新浏览器 -->
    <nav class="navbar">
      <RouterLink to="/" class="brand">🍜 日照美食</RouterLink>
      <div class="nav-links">
        <RouterLink to="/" class="nav-link">首页</RouterLink>
        <RouterLink to="/profile" class="nav-link">个人中心</RouterLink>
      </div>
    </nav>

    <!-- 路由出口：当前 URL 对应的页面组件会渲染在这里 -->
    <RouterView />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
}

.navbar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  background: #fff;
  box-shadow: 0 2px 10px rgba(120, 90, 50, 0.08);
}

.brand {
  font-size: 20px;
  font-weight: 700;
  color: #3a2e22;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 8px;
}

.nav-link {
  padding: 8px 18px;
  border-radius: 999px;
  text-decoration: none;
  color: #7a6f63;
  font-size: 15px;
  transition: all 0.2s;
}

.nav-link:hover {
  background: #fff1e0;
  color: #c77b2e;
}

/* 当前所在页面的导航项高亮 */
.nav-link.router-link-active {
  background: #ff8a3d;
  color: #fff;
}
</style>
