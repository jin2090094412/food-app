<script setup>
import { computed, ref } from 'vue'
import { foods } from '../data/foods.js'
import { favorites, toggleFavorite } from '../store/favorites.js'

// 我收藏的美食：从全部美食里过滤出 id 在收藏列表中的
const myFavorites = computed(() =>
  foods.filter((food) => favorites.ids.includes(food.id))
)

// 所有美食的平均评分
const avgRating = computed(() => {
  if (foods.length === 0) return '0.0'
  const sum = foods.reduce((total, food) => total + food.rating, 0)
  return (sum / foods.length).toFixed(1)
})

// 菜单点击后的轻提示
const tip = ref('')
let timer = null
function showTip(name) {
  tip.value = `「${name}」功能开发中，敬请期待`
  clearTimeout(timer)
  timer = setTimeout(() => {
    tip.value = ''
  }, 2000)
}

// 功能菜单（后续可把点击事件换成真实页面）
const menus = [
  { icon: '📖', name: '浏览历史' },
  { icon: '🔔', name: '消息通知' },
  { icon: '⚙️', name: '设置' },
  { icon: 'ℹ️', name: '关于我们' }
]
</script>

<template>
  <div class="profile-page">
    <!-- 用户信息卡片 -->
    <section class="user-card">
      <div class="avatar">🧑‍🎓</div>
      <div class="user-info">
        <h2>日照美食家</h2>
        <p class="bio">干饭人，干饭魂 🍚 记录校园周边的好味道</p>
      </div>
      <button class="edit-btn" @click="showTip('编辑资料')">编辑资料</button>
    </section>

    <!-- 数据统计 -->
    <section class="stats">
      <div class="stat-item">
        <div class="num">{{ favorites.ids.length }}</div>
        <div class="label">我的收藏</div>
      </div>
      <div class="stat-item">
        <div class="num">{{ foods.length }}</div>
        <div class="label">收录美食</div>
      </div>
      <div class="stat-item">
        <div class="num">{{ avgRating }}</div>
        <div class="label">平均评分</div>
      </div>
    </section>

    <!-- 我的收藏 -->
    <section class="fav-section">
      <h3 class="section-title">❤️ 我的收藏</h3>

      <div v-if="myFavorites.length" class="fav-grid">
        <div class="fav-card" v-for="food in myFavorites" :key="food.id">
          <div class="fav-emoji">{{ food.emoji }}</div>
          <div class="fav-info">
            <h4>{{ food.name }}</h4>
            <p>{{ food.category }} · ⭐ {{ food.rating }}</p>
          </div>
          <button class="remove-btn" @click="toggleFavorite(food.id)">取消</button>
        </div>
      </div>

      <div v-else class="empty">
        <div class="empty-emoji">🍽️</div>
        <p>还没有收藏任何美食</p>
        <RouterLink to="/" class="go-home">去首页逛逛 →</RouterLink>
      </div>
    </section>

    <!-- 功能菜单 -->
    <section class="menu-section">
      <h3 class="section-title">常用功能</h3>
      <div class="menu-list">
        <div
          class="menu-item"
          v-for="menu in menus"
          :key="menu.name"
          @click="showTip(menu.name)"
        >
          <span class="menu-icon">{{ menu.icon }}</span>
          <span class="menu-name">{{ menu.name }}</span>
          <span class="menu-arrow">›</span>
        </div>
      </div>
    </section>

    <!-- 轻提示 -->
    <transition name="toast">
      <div v-if="tip" class="toast">{{ tip }}</div>
    </transition>
  </div>
</template>

<style scoped>
.profile-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 28px 20px 60px;
}

.user-card {
  display: flex;
  align-items: center;
  gap: 18px;
  background: linear-gradient(135deg, #fff3e6, #ffe3cc);
  border-radius: 18px;
  padding: 24px;
  box-shadow: 0 6px 18px rgba(180, 120, 60, 0.12);
}

.avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
}

.user-info {
  flex: 1;
}

.user-info h2 {
  margin: 0 0 6px;
  font-size: 22px;
  color: #3a2e22;
}

.bio {
  margin: 0;
  font-size: 13px;
  color: #8a7d6f;
}

.edit-btn {
  border: none;
  background: #ff8a3d;
  color: #fff;
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s;
}

.edit-btn:hover {
  background: #f5762a;
}

.stats {
  display: flex;
  gap: 14px;
  margin: 18px 0 26px;
}

.stat-item {
  flex: 1;
  background: #fff;
  border-radius: 14px;
  padding: 18px 10px;
  text-align: center;
  box-shadow: 0 4px 14px rgba(120, 90, 50, 0.07);
}

.stat-item .num {
  font-size: 26px;
  font-weight: 700;
  color: #ff8a3d;
}

.stat-item .label {
  font-size: 13px;
  color: #8a7d6f;
  margin-top: 4px;
}

.section-title {
  font-size: 17px;
  color: #3a2e22;
  margin: 0 0 14px;
}

.fav-section,
.menu-section {
  margin-bottom: 28px;
}

.fav-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 14px;
}

.fav-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  border-radius: 14px;
  padding: 14px;
  box-shadow: 0 4px 14px rgba(120, 90, 50, 0.07);
}

.fav-emoji {
  font-size: 32px;
}

.fav-info {
  flex: 1;
  min-width: 0;
}

.fav-info h4 {
  margin: 0 0 4px;
  font-size: 15px;
  color: #3a2e22;
}

.fav-info p {
  margin: 0;
  font-size: 12px;
  color: #8a7d6f;
}

.remove-btn {
  border: 1px solid #f0d9c8;
  background: #fff;
  color: #c77b2e;
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
  cursor: pointer;
}

.remove-btn:hover {
  background: #fff1e0;
}

.empty {
  text-align: center;
  background: #fff;
  border-radius: 14px;
  padding: 40px 20px;
  color: #8a7d6f;
}

.empty-emoji {
  font-size: 44px;
  margin-bottom: 10px;
}

.empty p {
  margin: 0 0 12px;
}

.go-home {
  color: #ff8a3d;
  font-weight: 600;
}

.menu-list {
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(120, 90, 50, 0.07);
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  cursor: pointer;
  border-bottom: 1px solid #f6efe6;
  transition: background 0.15s;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:hover {
  background: #fff8f1;
}

.menu-icon {
  font-size: 20px;
}

.menu-name {
  flex: 1;
  font-size: 15px;
  color: #3a2e22;
}

.menu-arrow {
  color: #c9bdae;
  font-size: 22px;
}

.toast {
  position: fixed;
  left: 50%;
  bottom: 40px;
  transform: translateX(-50%);
  background: rgba(58, 46, 34, 0.92);
  color: #fff;
  padding: 10px 22px;
  border-radius: 999px;
  font-size: 14px;
  z-index: 99;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 10px);
}
</style>
