import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base — имя репозитория, чтобы сайт открывался по адресу gerych2.github.io/zvonimasteru/
export default defineConfig({
  plugins: [react()],
  base: '/zvonimasteru/',
})
