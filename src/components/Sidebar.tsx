import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Building2, 
  Home, 
  MessageSquare, 
  FileCheck 
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Manage Users', icon: Users },
    { id: 'analytics', label: 'Platform Analytics', icon: BarChart3 },
    { id: 'properties', label: 'Manage Properties', icon: Home },
    { id: 'companies', label: 'Manage Companies', icon: Building2 },
    { id: 'feedbacks', label: 'Feedbacks', icon: MessageSquare },
    { id: 'requests', label: 'Requests', icon: FileCheck },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-emerald-700 to-emerald-900 text-white flex flex-col shadow-xl">
      <div className="p-6 border-b border-emerald-600">
        <h1 className="text-2xl tracking-tight">EthioNest</h1>
        <p className="text-emerald-200 text-sm mt-1">Admin Dashboard</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-white text-emerald-900 shadow-lg'
                  : 'text-emerald-50 hover:bg-emerald-600'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-emerald-600">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
            <span>A</span>
          </div>
          <div>
            <p className="text-sm">Admin User</p>
            <p className="text-xs text-emerald-200">admin@ethionest.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
