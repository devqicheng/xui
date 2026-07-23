import { Outlet } from 'react-router-dom';
import Navbar from './components/common/Navbar';

export default function App() {
  return (
    <div className="demo-page">
      <Navbar />
      <div className="demo-main">
        <Outlet />
      </div>
    </div>
  );
}
