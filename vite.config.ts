import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — относительные пути к файлам, работает и на
// username.github.io, и на username.github.io/repo-name/ без правок.
// Роутинг — HashRouter (App.tsx), поэтому прямые ссылки на внутренние
// страницы (/#/services и т.д.) тоже работают на GitHub Pages без
// дополнительной настройки 404.html.
export default defineConfig({
  plugins: [react()],
  base: './',
});
