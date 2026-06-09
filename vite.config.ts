import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "path"

// Vite 配置：启用 React 插件、Tailwind CSS 插件，并设置 @ 路径别名
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    // 允许所有 host 访问，解决预览环境域名被拦截的问题
    allowedHosts: true,
  },
})
