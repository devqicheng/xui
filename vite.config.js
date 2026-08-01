// ============================================================
// vite.config.js — Vite 配置
// 宪章 7.1：Node 侧代码同样适用异步 IO，禁止 *Sync 系列 API。
// 日志插件全部改为 fs/promises 异步实现。
// ============================================================
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import fs from 'fs/promises';
import path from 'path';

// ============== Vite 错误日志插件（全异步） ==============
function errorLoggerPlugin() {
  const logDir = path.resolve(process.cwd(), 'logs');
  const errorLogFile = path.join(logDir, 'errors.log');
  const warnLogFile = path.join(logDir, 'warnings.log');

  return {
    name: 'vite-plugin-error-logger',

    async configureServer(server) {
      // 确保日志目录存在（异步）
      await fs.mkdir(logDir, { recursive: true });

      // 写入日志的辅助函数（异步 append）
      const writeLog = async (filePath, content) => {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${content}\n`;
        await fs.appendFile(filePath, logEntry, 'utf8');
      };

      // 监听 HMR 错误
      server.ws.on('__hmr_error__', (data) => {
        const content = `HMR Error: ${JSON.stringify(data, null, 2)}`;
        writeLog(errorLogFile, content);
      });

      // 监听自定义错误事件（来自 errorHandler.js）
      server.middlewares.use('/__error_log__', async (req, res) => {
        if (req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', async () => {
            try {
              const errorInfo = JSON.parse(body);
              const level = errorInfo.level || 'error';
              const logFile = level === 'warning' ? warnLogFile : errorLogFile;
              await writeLog(
                logFile,
                `[${errorInfo.type}] ${errorInfo.message}\n${errorInfo.stack || ''}\nContext: ${JSON.stringify(errorInfo.context || {})}`
              );
            } catch (e) {
              // 解析失败静默处理
            }
          });
        }
        res.end('ok');
      });
    },

    closeBundle() {
      // 构建完成时的清理工作
    },
  };
}

// ============== Vite 配置 ==============
export default defineConfig({
  plugins: [react(), errorLoggerPlugin()],

  // 开发服务器配置
  server: {
    port: 3000,
    host: true,
  },

  // 构建配置
  build: {
    target: 'es2015',
    outDir: 'dist',
    sourcemap: true,
  },

  // 环境变量
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version || '1.0.0'),
  },

  // 测试配置（Vitest，宪章第八章质量门禁）
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    globals: true,
  },
});
