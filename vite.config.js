import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // Project lives on /mnt/c (Windows filesystem) under WSL — inotify
    // events don't fire from the Windows side, so HMR misses file changes.
    // Polling is the standard workaround.
    watch: {
      usePolling: true,
      interval: 300,
    },
  },
})
