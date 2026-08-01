// ============================================================
// routes.jsx — 路由配置（react-router-dom v7）
// 宪章 3.1：路由配置独立成文件，页面入口保持轻量。
// ============================================================
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import UIGallery from './pages/UIGallery';
import Design from './pages/Design';

/**
 * 应用路由表
 * @returns {JSX.Element}
 */
const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="coms" element={<UIGallery />} />
      <Route path="design" element={<Design />} />
    </Route>
  </Routes>
);

export default AppRoutes;
