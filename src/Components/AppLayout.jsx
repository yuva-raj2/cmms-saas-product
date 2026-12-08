import { Outlet, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Box, Wrench, ClipboardList, 
  Package, Users, Settings, Factory, Bell, Search 
} from 'lucide-react';

const menuItems = [
  { path: '/dashboard', name: 'Management Console', icon: LayoutDashboard },
  { path: '/assets', name: 'Digital Tracking', icon: Box },
  { path: '/work-orders', name: 'Tracking Management', icon: ClipboardList },
  { path: '/maintenance', name: 'Preventive Maint.', icon: Wrench },
  { path: '/inventory', name: 'Inventory', icon: Package },
  { path: '/users', name: 'User Management', icon: Users },
];

export default function AppLayout() {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-[#0a0a0a] text-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-[#111111] border-r border-gray-800 flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-gray-800">
          <Factory className="w-6 h-6 text-teal-400" />
          <span className="text-lg font-bold tracking-tight">YUVITRA <span className="text-gray-500 text-sm">CMMS</span></span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive 
                    ? 'bg-teal-500/10 text-teal-400 border border-teal-500/20' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <Link to="/settings" className="flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-white text-sm">
            <Settings className="w-5 h-5" /> Settings
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-[#111111] border-b border-gray-800 flex items-center justify-between px-6">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search assets, work orders..." 
              className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-teal-500/50 transition-colors"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-800">
              <div className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-black font-bold text-sm">Y</div>
              <div className="text-sm">
                <p className="font-medium text-white">Yuvi</p>
                <p className="text-xs text-gray-500">Plant Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#0a0a0a]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}