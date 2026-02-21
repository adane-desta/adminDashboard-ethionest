import { 
  Users, 
  Building2, 
  Home, 
  TrendingUp, 
  AlertCircle,
  CheckCircle,
  Clock
} from 'lucide-react';

export function Dashboard() {
  const stats = [
    { 
      label: 'Total Users', 
      value: '12,458', 
      change: '+12.5%', 
      icon: Users, 
      color: 'bg-blue-500' 
    },
    { 
      label: 'Active Companies', 
      value: '342', 
      change: '+8.2%', 
      icon: Building2, 
      color: 'bg-purple-500' 
    },
    { 
      label: 'Listed Properties', 
      value: '8,921', 
      change: '+15.3%', 
      icon: Home, 
      color: 'bg-emerald-500' 
    },
    { 
      label: 'Monthly Revenue', 
      value: '$45,678', 
      change: '+23.1%', 
      icon: TrendingUp, 
      color: 'bg-orange-500' 
    },
  ];

  const recentActivities = [
    { 
      type: 'success', 
      message: 'New company "Sunshine Realty" approved', 
      time: '5 min ago' 
    },
    { 
      type: 'warning', 
      message: 'Property listing flagged for review', 
      time: '12 min ago' 
    },
    { 
      type: 'info', 
      message: '3 new property requests pending', 
      time: '25 min ago' 
    },
    { 
      type: 'success', 
      message: 'User complaint resolved', 
      time: '1 hour ago' 
    },
    { 
      type: 'warning', 
      message: 'Company verification needed', 
      time: '2 hours ago' 
    },
  ];

  const pendingTasks = [
    { task: 'Company Registrations', count: 5 },
    { task: 'Property Approvals', count: 12 },
    { task: 'User Complaints', count: 3 },
    { task: 'Verification Requests', count: 8 },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Welcome back, Admin!</h1>
        <p className="text-gray-600">Here&apos;s what&apos;s happening with EthioNest today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-600 text-sm">{stat.change}</span>
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{stat.label}</h3>
              <p className="text-2xl">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl mb-4">Recent Activities</h2>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const icons = {
                success: <CheckCircle className="w-5 h-5 text-green-500" />,
                warning: <AlertCircle className="w-5 h-5 text-orange-500" />,
                info: <Clock className="w-5 h-5 text-blue-500" />,
              };

              return (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  {icons[activity.type as keyof typeof icons]}
                  <div className="flex-1">
                    <p className="text-gray-800">{activity.message}</p>
                    <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl mb-4">Pending Tasks</h2>
          <div className="space-y-3">
            {pendingTasks.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">{item.task}</span>
                <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition-colors">
            View All Tasks
          </button>
        </div>
      </div>
    </div>
  );
}
