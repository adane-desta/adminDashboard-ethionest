import { useState } from 'react';
import { Search, Ban, Trash2, Eye, UserCheck } from 'lucide-react';

export function ManageUsers() {
  const [searchTerm, setSearchTerm] = useState('');
  const [users] = useState([
    { 
      id: 1, 
      name: 'Abebe Kebede', 
      email: 'abebe@email.com', 
      role: 'Buyer', 
      status: 'Active', 
      joinDate: '2024-01-15',
      properties: 3
    },
    { 
      id: 2, 
      name: 'Sara Mohammed', 
      email: 'sara@email.com', 
      role: 'Seller', 
      status: 'Active', 
      joinDate: '2024-02-20',
      properties: 12
    },
    { 
      id: 3, 
      name: 'John Smith', 
      email: 'john@email.com', 
      role: 'Buyer', 
      status: 'Banned', 
      joinDate: '2024-03-10',
      properties: 0
    },
    { 
      id: 4, 
      name: 'Fatima Ahmed', 
      email: 'fatima@email.com', 
      role: 'Agent', 
      status: 'Active', 
      joinDate: '2024-01-05',
      properties: 25
    },
    { 
      id: 5, 
      name: 'David Wilson', 
      email: 'david@email.com', 
      role: 'Buyer', 
      status: 'Active', 
      joinDate: '2024-04-12',
      properties: 1
    },
    { 
      id: 6, 
      name: 'Marta Tesfaye', 
      email: 'marta@email.com', 
      role: 'Seller', 
      status: 'Active', 
      joinDate: '2024-02-28',
      properties: 8
    },
  ]);

  const handleBanUser = (userId: number, userName: string) => {
    if (confirm(`Are you sure you want to ban ${userName}?`)) {
      alert(`User ${userName} has been banned`);
    }
  };

  const handleDeleteUser = (userId: number, userName: string) => {
    if (confirm(`Are you sure you want to delete ${userName}? This action cannot be undone.`)) {
      alert(`User ${userName} has been deleted`);
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Manage Users</h1>
        <p className="text-gray-600">View and manage all users on the platform</p>
      </div>

      {/* Search and Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
        <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
          <p className="text-emerald-700 text-sm">Total Users</p>
          <p className="text-3xl text-emerald-900 mt-1">{users.length}</p>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm text-gray-600">User</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Email</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Role</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Status</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Properties</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Join Date</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white">
                        {user.name.charAt(0)}
                      </div>
                      <span>{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      user.status === 'Active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{user.properties}</td>
                  <td className="px-6 py-4 text-gray-600">{user.joinDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-blue-600" />
                      </button>
                      {user.status === 'Active' ? (
                        <button 
                          onClick={() => handleBanUser(user.id, user.name)}
                          className="p-2 hover:bg-orange-50 rounded-lg transition-colors group"
                          title="Ban User"
                        >
                          <Ban className="w-4 h-4 text-orange-600" />
                        </button>
                      ) : (
                        <button 
                          className="p-2 hover:bg-green-50 rounded-lg transition-colors group"
                          title="Unban User"
                        >
                          <UserCheck className="w-4 h-4 text-green-600" />
                        </button>
                      )}
                      <button 
                        onClick={() => handleDeleteUser(user.id, user.name)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                        title="Delete User"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
