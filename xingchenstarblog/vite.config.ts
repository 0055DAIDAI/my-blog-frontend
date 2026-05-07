import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path' // 引入 path 模块
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
  server: {
    host: true, // 1. 设置为 true，允许外部访问
    port: 5173, // 2. 指定端口（可选，默认就是5173）
    open: true  // 3. 启动时自动打开浏览器（可选）
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
})
