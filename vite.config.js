import { vitePlugin as vuePlugin } from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import fs from 'fs';
import path from 'path';

// ============== Vite 错误日志插件 ==============
function errorLoggerPlugin() {
  const logDir = path.resolve(process.cwd(), 'logs');
  const errorLogFile = path.join(logDir, 'errors.log');
  const warnLogFile = path.join(logDir, 'warnings.log');
  
  return {
    name: 'vite-plugin-error-logger',
    
    configureServer(server) {
      // 确保日志目录存在
      if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
      }
      
      // 写入日志的辅助函数
      const writeLog = (filePath, content) => {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] ${content}\n`;
        fs.appendFileSync(filePath, logEntry);
      };
      
      // 监听 HMR 错误
      server.ws.on('__hmr_error__', (data) => {
        const content = `HMR Error: ${JSON.stringify(data, null, 2)}`;
        writeLog(errorLogFile, content);
        console.error('[ErrorLogger] HMR Error logged');
      });
      
      // 监听自定义错误事件（来自 errorHandler.js）
      server.middlewares.use('/__error_log__', (req, res) => {
        if (req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', () => {
            try {
              const errorInfo = JSON.parse(body);
              const level = errorInfo.level || 'error';
              const logFile = level === 'warning' ? warnLogFile : errorLogFile;
              writeLog(logFile, `[${errorInfo.type}] ${errorInfo.message}\n${errorInfo.stack || ''}\nContext: ${JSON.stringify(errorInfo.context || {})}`);
              console.log(`[ErrorLogger] ${level.toUpperCase()} logged: ${errorInfo.message}`);
            } catch (e) {
              console.error('[ErrorLogger] Failed to parse error:', e);
            }
          });
        }
        res.end('ok');
      });
      
      console.log('[ErrorLogger] 开发环境错误日志已启用');
      console.log(`[ErrorLogger] 日志文件: ${errorLogFile}`);
    },
    
    closeBundle() {
      // 构建完成时的清理工作
      console.log('[ErrorLogger] 构建完成');
    }
  };
}

// ============== Vite 配置 ==============
export default defineConfig({
  plugins: [
    vuePlugin(),
    errorLoggerPlugin(),
  ],
  
  // 开发服务器配置
  server: {
    port: 5173,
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
});
