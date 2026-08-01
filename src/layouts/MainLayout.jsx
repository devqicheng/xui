// ============================================================
// layouts/MainLayout.jsx — 主布局骨架（含导航栏）
// 宪章 3.1：页面布局骨架放 layouts/，页面容器不重复拼装导航。
// ============================================================
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';

/**
 * 主布局：导航栏 + 内容出口
 * @returns {JSX.Element}
 */
const MainLayout = () => (
  <div className="demo-page">
    <Navbar />
    <div className="demo-main">
      <Outlet />
    </div>
  </div>
);

export default MainLayout;
