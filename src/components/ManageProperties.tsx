import { useState } from 'react';
import { Search, CheckCircle, XCircle, Eye, MapPin } from 'lucide-react';

export function ManageProperties() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const [properties] = useState([
    {
      id: 1,
      title: 'Modern Apartment in Bole',
      company: 'Sunshine Realty',
      location: 'Bole, Addis Ababa',
      price: '$250,000',
      type: 'Apartment',
      status: 'Pending',
      bedrooms: 3,
      area: '120 sqm',
      listedDate: '2024-06-05'
    },
    {
      id: 2,
      title: 'Luxury Villa in CMC',
      company: 'Prime Properties',
      location: 'CMC, Addis Ababa',
      price: '$850,000',
      type: 'House',
      status: 'Approved',
      bedrooms: 5,
      area: '450 sqm',
      listedDate: '2024-06-01'
    },
    {
      id: 3,
      title: 'Commercial Space in Piazza',
      company: 'Urban Homes',
      location: 'Piazza, Addis Ababa',
      price: '$180,000',
      type: 'Commercial',
      status: 'Pending',
      bedrooms: 0,
      area: '200 sqm',
      listedDate: '2024-06-07'
    },
    {
      id: 4,
      title: 'Residential Land in Saris',
      company: 'Dream Homes',
      location: 'Saris, Addis Ababa',
      price: '$95,000',
      type: 'Land',
      status: 'Rejected',
      bedrooms: 0,
      area: '500 sqm',
      listedDate: '2024-06-03'
    },
    {
      id: 5,
      title: 'Family Home in Ayat',
      company: 'Metro Living',
      location: 'Ayat, Addis Ababa',
      price: '$320,000',
      type: 'House',
      status: 'Approved',
      bedrooms: 4,
      area: '280 sqm',
      listedDate: '2024-05-28'
    },
    {
      id: 6,
      title: 'Studio Apartment in 22',
      company: 'Sunshine Realty',
      location: '22 Mazoria, Addis Ababa',
      price: '$75,000',
      type: 'Apartment',
      status: 'Pending',
      bedrooms: 1,
      area: '45 sqm',
      listedDate: '2024-06-08'
    },
  ]);

  const handleApprove = (propertyId: number, title: string) => {
    if (confirm(`Approve property: ${title}?`)) {
      alert(`Property "${title}" has been approved`);
    }
  };

  const handleReject = (propertyId: number, title: string) => {
    const reason = prompt(`Reject property: ${title}?\n\nPlease provide a reason:`);
    if (reason) {
      alert(`Property "${title}" has been rejected. Reason: ${reason}`);
    }
  };

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || property.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: properties.length,
    pending: properties.filter(p => p.status === 'Pending').length,
    approved: properties.filter(p => p.status === 'Approved').length,
    rejected: properties.filter(p => p.status === 'Rejected').length,
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Manage Properties</h1>
        <p className="text-gray-600">Review and manage property listings</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-600 text-sm">Total Properties</p>
          <p className="text-2xl mt-1">{stats.total}</p>
        </div>
        <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
          <p className="text-orange-700 text-sm">Pending Review</p>
          <p className="text-2xl text-orange-900 mt-1">{stats.pending}</p>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border border-green-200">
          <p className="text-green-700 text-sm">Approved</p>
          <p className="text-2xl text-green-900 mt-1">{stats.approved}</p>
        </div>
        <div className="bg-red-50 rounded-xl p-4 border border-red-200">
          <p className="text-red-700 text-sm">Rejected</p>
          <p className="text-2xl text-red-900 mt-1">{stats.rejected}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search properties by title or location..."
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
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="h-48 bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-6xl">
              🏠
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg">{property.title}</h3>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  property.status === 'Approved' ? 'bg-green-100 text-green-700' :
                  property.status === 'Pending' ? 'bg-orange-100 text-orange-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {property.status}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                <MapPin className="w-4 h-4" />
                <span>{property.location}</span>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded">{property.type}</span>
                <span>{property.bedrooms > 0 ? `${property.bedrooms} beds` : property.area}</span>
              </div>

              <p className="text-2xl text-emerald-600 mb-3">{property.price}</p>
              
              <p className="text-sm text-gray-600 mb-4">by {property.company}</p>

              <div className="flex gap-2">
                <button 
                  className="flex-1 flex items-center justify-center gap-2 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="View Details"
                >
                  <Eye className="w-4 h-4" />
                  View
                </button>
                {property.status === 'Pending' && (
                  <>
                    <button 
                      onClick={() => handleApprove(property.id, property.title)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </button>
                    <button 
                      onClick={() => handleReject(property.id, property.title)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
