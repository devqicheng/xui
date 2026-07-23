import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5174, host: true },
  build: {
    // 代码分割优化
    rollupOptions: {
      output: {
        manualChunks(id) {
          // React 核心库
          if (id.includes('node_modules/react')) {
            return 'react-vendor';
          }
          if (id.includes('node_modules/react-dom')) {
            return 'react-dom-vendor';
          }
          // marked 单独打包（按需加载）
          if (id.includes('node_modules/marked')) {
            return 'marked';
          }
          // prismjs 单独打包（按需加载）
          if (id.includes('node_modules/prismjs')) {
            return 'prism';
          }
          // 其他 node_modules 归为 vendor
          if (id.includes('node_modules')) {
            return 'vendor';
          }
        },
      },
    },
    cssCodeSplit: true,
    chunkSizeWarningLimit: 300,
    minify: 'esbuild',
    cssTarget: 'chrome80',
    sourcemap: false,
  },
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'prismjs',
      'prismjs/components/prism-jsx',
      'prismjs/components/prism-css',
    ],
  },
});
