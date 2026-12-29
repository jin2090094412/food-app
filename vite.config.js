import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // 相对路径打包：dist 放在任意子目录、用 Python 托管或部署到 GitHub Pages 都能正确加载资源
  base: './',
  plugins: [vue()],
})
