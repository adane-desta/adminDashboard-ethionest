import { useState } from 'react';
import { Search, CheckCircle, XCircle, Eye, Building2, Ban } from 'lucide-react';

export function ManageCompanies() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const [companies] = useState([
    {
      id: 1,
      name: 'Sunshine Realty',
      email: 'contact@sunshine.com',
      phone: '+251-911-234567',
      properties: 145,
      status: 'Active',
      verified: true,
      joinDate: '2023-05-12',
      revenue: '$125,400'
    },
    {
      id: 2,
      name: 'Prime Properties',
      email: 'info@primeproperties.com',
      phone: '+251-911-345678',
      properties: 98,
      status: 'Active',
      verified: true,
      joinDate: '2023-08-20',
      revenue: '$89,200'
    },
    {
      id: 3,
      name: 'Urban Homes',
      email: 'hello@urbanhomes.com',
      phone: '+251-911-456789',
      properties: 132,
      status: 'Active',
      verified: true,
      joinDate: '2023-03-15',
      revenue: '$156,800'
    },
    {
      id: 4,
      name: 'Dream Homes',
      email: 'contact@dreamhomes.com',
      phone: '+251-911-567890',
      properties: 76,
      status: 'Suspended',
      verified: false,
      joinDate: '2024-01-10',
      revenue: '$45,600'
    },
    {
      id: 5,
      name: 'Metro Living',
      email: 'info@metroliving.com',
      phone: '+251-911-678901',
      properties: 87,
      status: 'Active',
      verified: true,
      joinDate: '2023-11-05',
      revenue: '$72,300'
    },
    {
      id: 6,
      name: 'Elite Estates',
      email: 'contact@eliteestates.com',
      phone: '+251-911-789012',
      properties: 54,
      status: 'Active',
      verified: false,
      joinDate: '2024-04-22',
      revenue: '$38,900'
    },
  ]);

  const handleVerify = (companyId: number, companyName: string) => {
    if (confirm(`Verify company: ${companyName}?`)) {
      alert(`Company "${companyName}" has been verified`);
    }
  };

  const handleSuspend = (companyId: number, companyName: string) => {
    const reason = prompt(`Suspend company: ${companyName}?\n\nPlease provide a reason:`);
    if (reason) {
      alert(`Company "${companyName}" has been suspended. Reason: ${reason}`);
    }
  };

  const handleDelete = (companyId: number, companyName: string) => {
    if (confirm(`Are you sure you want to delete ${companyName}? This action cannot be undone.`)) {
      alert(`Company "${companyName}" has been deleted`);
    }
  };

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || company.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: companies.length,
    active: companies.filter(c => c.status === 'Active').length,
    verified: companies.filter(c => c.verified).length,
    suspended: companies.filter(c => c.status === 'Suspended').length,
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Manage Companies</h1>
        <p className="text-gray-600">Oversee company registrations and credibility</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-600 text-sm">Total Companies</p>
          <p className="text-2xl mt-1">{stats.total}</p>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border border-green-200">
          <p className="text-green-700 text-sm">Active Companies</p>
          <p className="text-2xl text-green-900 mt-1">{stats.active}</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <p className="text-blue-700 text-sm">Verified</p>
          <p className="text-2xl text-blue-900 mt-1">{stats.verified}</p>
        </div>
        <div className="bg-red-50 rounded-xl p-4 border border-red-200">
          <p className="text-red-700 text-sm">Suspended</p>
          <p className="text-2xl text-red-900 mt-1">{stats.suspended}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search companies by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Companies Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Company</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Contact</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Properties</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Revenue</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Status</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Join Date</th>
                <th className="px-6 py-4 text-left text-sm text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredCompanies.map((company) => (
                <tr key={company.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white">
                        <Building2 className="w-6 h-6" />
                      </div>
                      <div>
                        <p>{company.name}</p>
                        {company.verified && (
                          <div className="flex items-center gap-1 mt-1">
                            <CheckCircle className="w-3 h-3 text-blue-600" />
                            <span className="text-xs text-blue-600">Verified</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-600">{company.email}</p>
                    <p className="text-sm text-gray-500">{company.phone}</p>
                  </td>
                  <td className="px-6 py-4">{company.properties}</td>
                  <td className="px-6 py-4 text-gray-600">{company.revenue}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      company.status === 'Active' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {company.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{company.joinDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button 
                        className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4 text-blue-600" />
                      </button>
                      {!company.verified && (
                        <button 
                          onClick={() => handleVerify(company.id, company.name)}
                          className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                          title="Verify Company"
                        >
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </button>
                      )}
                      {company.status === 'Active' ? (
                        <button 
                          onClick={() => handleSuspend(company.id, company.name)}
                          className="p-2 hover:bg-orange-50 rounded-lg transition-colors"
                          title="Suspend Company"
                        >
                          <Ban className="w-4 h-4 text-orange-600" />
                        </button>
                      ) : (
                        <button 
                          onClick={() => handleVerify(company.id, company.name)}
                          className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                          title="Activate Company"
                        >
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(company.id, company.name)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Company"
                      >
                        <XCircle className="w-4 h-4 text-red-600" />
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
