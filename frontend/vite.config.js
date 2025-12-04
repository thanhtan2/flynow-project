import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true, // Bắt buộc để Windows cập nhật code khi bạn sửa file
    },
    host: true, // Để mở port ra ngoài Docker
    strictPort: true,
    port: 5173, 
  }
})