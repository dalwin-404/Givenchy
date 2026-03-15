import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // This makes all routes (including /order-success) serve index.html
    // So React can handle them on the frontend
    historyApiFallback: true,
  }
});