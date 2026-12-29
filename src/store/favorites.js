import { reactive } from 'vue'

// 收藏数据的本地存储键名
const STORAGE_KEY = 'food-app-favorites'

// 从 localStorage 读取上次的收藏 id 列表
function loadIds() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

// 共享的收藏状态：首页 Home.vue 和个人中心 Profile.vue 都引用它
export const favorites = reactive({
  ids: loadIds()
})

// 切换某道菜的收藏状态，并写入 localStorage 持久化
export function toggleFavorite(id) {
  const i = favorites.ids.indexOf(id)
  if (i === -1) {
    favorites.ids.push(id)
  } else {
    favorites.ids.splice(i, 1)
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.ids))
}

// 判断某道菜是否已收藏
export function isFavorite(id) {
  return favorites.ids.includes(id)
}
