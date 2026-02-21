import { DollarSign, TrendingUp, Users, Home } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

export function PlatformAnalytics() {
  const revenueData = [
    { month: 'Jan', revenue: 12500, users: 450 },
    { month: 'Feb', revenue: 18200, users: 520 },
    { month: 'Mar', revenue: 22100, users: 680 },
    { month: 'Apr', revenue: 28500, users: 820 },
    { month: 'May', revenue: 35200, users: 1050 },
    { month: 'Jun', revenue: 45678, users: 1245 },
  ];

  const propertyData = [
    { name: 'Apartments', value: 3421, color: '#10b981' },
    { name: 'Houses', value: 2156, color: '#3b82f6' },
    { name: 'Commercial', value: 1845, color: '#f59e0b' },
    { name: 'Land', value: 1499, color: '#8b5cf6' },
  ];

  const companyPerformance = [
    { name: 'Sunshine Realty', properties: 145, sales: 89 },
    { name: 'Urban Homes', properties: 132, sales: 76 },
    { name: 'Prime Properties', properties: 98, sales: 65 },
    { name: 'Metro Living', properties: 87, sales: 54 },
    { name: 'Dream Homes', properties: 76, sales: 48 },
  ];

  const metrics = [
    { 
      label: 'Total Revenue', 
      value: '$162,178', 
      change: '+23.5%', 
      icon: DollarSign,
      color: 'bg-green-500'
    },
    { 
      label: 'Active Listings', 
      value: '8,921', 
      change: '+12.3%', 
      icon: Home,
      color: 'bg-blue-500'
    },
    { 
      label: 'New Users', 
      value: '4,765', 
      change: '+18.7%', 
      icon: Users,
      color: 'bg-purple-500'
    },
    { 
      label: 'Growth Rate', 
      value: '34.2%', 
      change: '+5.2%', 
      icon: TrendingUp,
      color: 'bg-orange-500'
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Platform Analytics</h1>
        <p className="text-gray-600">Monitor platform performance and monetization</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div key={metric.label} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className={`${metric.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-600 text-sm">{metric.change}</span>
              </div>
              <h3 className="text-gray-600 text-sm mb-1">{metric.label}</h3>
              <p className="text-2xl">{metric.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Revenue Trend */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl mb-4">Revenue & User Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }} 
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#10b981" 
                strokeWidth={2}
                name="Revenue ($)"
              />
              <Line 
                type="monotone" 
                dataKey="users" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="New Users"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Property Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl mb-4">Property Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={propertyData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {propertyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-xl mb-4">Top Performing Companies</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={companyPerformance}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }} 
            />
            <Legend />
            <Bar dataKey="properties" fill="#10b981" name="Total Properties" />
            <Bar dataKey="sales" fill="#3b82f6" name="Successful Sales" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Monetization Reports */}
      <div className="mt-6 bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-xl mb-4">Monetization Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-green-700 text-sm mb-1">Subscription Revenue</p>
            <p className="text-2xl text-green-900">$89,450</p>
            <p className="text-sm text-green-600 mt-2">55% of total revenue</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-blue-700 text-sm mb-1">Commission Revenue</p>
            <p className="text-2xl text-blue-900">$58,728</p>
            <p className="text-sm text-blue-600 mt-2">36% of total revenue</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <p className="text-purple-700 text-sm mb-1">Premium Features</p>
            <p className="text-2xl text-purple-900">$14,000</p>
            <p className="text-sm text-purple-600 mt-2">9% of total revenue</p>
          </div>
        </div>
      </div>
    </div>
  );
}
