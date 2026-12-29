<script setup>
import { foods } from '../data/foods.js'
import { favorites, toggleFavorite } from '../store/favorites.js'
</script>

<template>
  <div class="page">
    <header class="header">
      <h1>🍽️ 日照里的美食</h1>
      <p>从一顿饭开始，重新认识一座城 · 共 {{ foods.length }} 道</p>
    </header>

    <div class="grid">
      <div class="card" v-for="food in foods" :key="food.id">
        <div class="emoji">{{ food.emoji }}</div>
        <div class="info">
          <h3>{{ food.name }}</h3>
          <p class="desc">{{ food.desc }}</p>
          <div class="meta">
            <span class="tag">{{ food.category }}</span>
            <span class="rating">⭐ {{ food.rating }}</span>
            <button
              class="fav-btn"
              :class="{ active: favorites.ids.includes(food.id) }"
              @click="toggleFavorite(food.id)"
            >
              {{ favorites.ids.includes(food.id) ? '❤️ 已收藏' : '🤍 收藏' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 32px 20px;
}

.header {
  text-align: center;
  margin-bottom: 28px;
}

.header h1 {
  font-size: 32px;
  margin: 0 0 8px;
  color: #3a2e22;
}

.header p {
  margin: 0;
  color: #8a7d6f;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 18px;
}

.card {
  display: flex;
  gap: 14px;
  background: #fff;
  border-radius: 14px;
  padding: 16px;
  box-shadow: 0 4px 14px rgba(120, 90, 50, 0.08);
  transition: transform 0.2s;
}

.card:hover {
  transform: translateY(-3px);
}

.emoji {
  font-size: 44px;
  line-height: 1;
}

.info {
  flex: 1;
  min-width: 0;
}

.info h3 {
  margin: 0 0 6px;
  font-size: 18px;
  color: #3a2e22;
}

.desc {
  margin: 0 0 10px;
  font-size: 13px;
  color: #7a6f63;
  line-height: 1.5;
}

.meta {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.tag {
  font-size: 12px;
  background: #fff1e0;
  color: #c77b2e;
  padding: 3px 10px;
  border-radius: 999px;
}

.rating {
  font-size: 13px;
  color: #e08a1e;
  font-weight: 600;
}

.fav-btn {
  margin-left: auto;
  border: 1px solid #e5d9c8;
  background: #fff;
  border-radius: 999px;
  padding: 4px 12px;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.fav-btn.active {
  background: #ffe9ec;
  border-color: #ffb3c0;
  color: #e0456b;
}
</style>
