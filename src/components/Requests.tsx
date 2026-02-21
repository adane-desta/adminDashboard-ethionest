import { useState } from 'react';
import { Building2, Home, CheckCircle, XCircle, Eye, Clock } from 'lucide-react';

export function Requests() {
  const [activeTab, setActiveTab] = useState('companies');

  const [companyRequests] = useState([
    {
      id: 1,
      name: 'Golden Gate Properties',
      email: 'contact@goldengate.com',
      phone: '+251-911-123456',
      address: 'Bole, Addis Ababa',
      registrationNumber: 'REG-2024-001',
      documents: ['Business License', 'Tax Certificate'],
      submittedDate: '2024-06-08',
      status: 'Pending'
    },
    {
      id: 2,
      name: 'Heritage Homes',
      email: 'info@heritagehomes.com',
      phone: '+251-911-234567',
      address: 'CMC, Addis Ababa',
      registrationNumber: 'REG-2024-002',
      documents: ['Business License', 'Tax Certificate', 'Trade Permit'],
      submittedDate: '2024-06-07',
      status: 'Pending'
    },
    {
      id: 3,
      name: 'Skyline Realty',
      email: 'hello@skyline.com',
      phone: '+251-911-345678',
      address: 'Piazza, Addis Ababa',
      registrationNumber: 'REG-2024-003',
      documents: ['Business License'],
      submittedDate: '2024-06-06',
      status: 'Pending'
    },
  ]);

  const [propertyRequests] = useState([
    {
      id: 1,
      title: 'Luxury Penthouse in Bole',
      company: 'Sunshine Realty',
      type: 'Apartment',
      price: '$450,000',
      location: 'Bole, Addis Ababa',
      bedrooms: 4,
      area: '280 sqm',
      description: 'Stunning penthouse with panoramic city views, modern finishes, and premium amenities.',
      submittedDate: '2024-06-08',
      status: 'Pending'
    },
    {
      id: 2,
      title: 'Commercial Building in Merkato',
      company: 'Prime Properties',
      type: 'Commercial',
      price: '$1,200,000',
      location: 'Merkato, Addis Ababa',
      bedrooms: 0,
      area: '850 sqm',
      description: 'Prime commercial property in the heart of Merkato, ideal for retail or office space.',
      submittedDate: '2024-06-07',
      status: 'Pending'
    },
    {
      id: 3,
      title: 'Family Villa in Ayat',
      company: 'Urban Homes',
      type: 'House',
      price: '$380,000',
      location: 'Ayat, Addis Ababa',
      bedrooms: 5,
      area: '350 sqm',
      description: 'Spacious family villa with garden, garage, and modern amenities in quiet neighborhood.',
      submittedDate: '2024-06-07',
      status: 'Pending'
    },
    {
      id: 4,
      title: 'Investment Land in Lebu',
      company: 'Dream Homes',
      type: 'Land',
      price: '$125,000',
      location: 'Lebu, Addis Ababa',
      bedrooms: 0,
      area: '600 sqm',
      description: 'Prime residential land in developing area with access to main roads and utilities.',
      submittedDate: '2024-06-06',
      status: 'Pending'
    },
  ]);

  const handleApproveCompany = (companyId: number, companyName: string) => {
    if (confirm(`Approve company registration: ${companyName}?`)) {
      alert(`Company "${companyName}" has been approved and can now list properties`);
    }
  };

  const handleRejectCompany = (companyId: number, companyName: string) => {
    const reason = prompt(`Reject company registration: ${companyName}?\n\nPlease provide a reason:`);
    if (reason) {
      alert(`Company "${companyName}" registration has been rejected. Reason: ${reason}`);
    }
  };

  const handleApproveProperty = (propertyId: number, propertyTitle: string) => {
    if (confirm(`Approve property: ${propertyTitle}?`)) {
      alert(`Property "${propertyTitle}" has been approved and is now live`);
    }
  };

  const handleRejectProperty = (propertyId: number, propertyTitle: string) => {
    const reason = prompt(`Reject property: ${propertyTitle}?\n\nPlease provide a reason:`);
    if (reason) {
      alert(`Property "${propertyTitle}" has been rejected. Reason: ${reason}`);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Approval Requests</h1>
        <p className="text-gray-600">Review and approve company and property requests</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
          <p className="text-orange-700 text-sm">Pending Company Requests</p>
          <p className="text-2xl text-orange-900 mt-1">{companyRequests.length}</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <p className="text-blue-700 text-sm">Pending Property Requests</p>
          <p className="text-2xl text-blue-900 mt-1">{propertyRequests.length}</p>
        </div>
        <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
          <p className="text-purple-700 text-sm">Total Pending</p>
          <p className="text-2xl text-purple-900 mt-1">{companyRequests.length + propertyRequests.length}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 bg-white rounded-xl shadow-sm border border-gray-100 p-2 inline-flex gap-2">
        <button
          onClick={() => setActiveTab('companies')}
          className={`px-6 py-2 rounded-lg transition-colors ${
            activeTab === 'companies'
              ? 'bg-emerald-600 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4" />
            Company Requests
          </div>
        </button>
        <button
          onClick={() => setActiveTab('properties')}
          className={`px-6 py-2 rounded-lg transition-colors ${
            activeTab === 'properties'
              ? 'bg-emerald-600 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <div className="flex items-center gap-2">
            <Home className="w-4 h-4" />
            Property Requests
          </div>
        </button>
      </div>

      {/* Company Requests */}
      {activeTab === 'companies' && (
        <div className="space-y-4">
          {companyRequests.map((company) => (
            <div key={company.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white">
                  <Building2 className="w-8 h-8" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl mb-1">{company.name}</h3>
                      <p className="text-sm text-gray-600">Registration: {company.registrationNumber}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      {company.submittedDate}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Contact Information</p>
                      <p className="text-sm">{company.email}</p>
                      <p className="text-sm">{company.phone}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Address</p>
                      <p className="text-sm">{company.address}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-2">Submitted Documents</p>
                    <div className="flex gap-2 flex-wrap">
                      {company.documents.map((doc, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4 border-t border-gray-100">
                    <button 
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      View Documents
                    </button>
                    <button 
                      onClick={() => handleApproveCompany(company.id, company.name)}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve Company
                    </button>
                    <button 
                      onClick={() => handleRejectCompany(company.id, company.name)}
                      className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Property Requests */}
      {activeTab === 'properties' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyRequests.map((property) => (
            <div key={property.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-6xl">
                🏠
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">
                    Pending Approval
                  </span>
                  <span className="text-xs text-gray-500">{property.submittedDate}</span>
                </div>

                <h3 className="text-lg mb-2">{property.title}</h3>
                
                <div className="space-y-2 mb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Company:</span>
                    <span>{property.company}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Type:</span>
                    <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">{property.type}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Location:</span>
                    <span>{property.location.split(',')[0]}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Area:</span>
                    <span>{property.area}</span>
                  </div>
                </div>

                <p className="text-2xl text-emerald-600 mb-3">{property.price}</p>
                
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{property.description}</p>

                <div className="flex gap-2">
                  <button 
                    className="flex-1 flex items-center justify-center gap-2 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  <button 
                    onClick={() => handleApproveProperty(property.id, property.title)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Approve
                  </button>
                  <button 
                    onClick={() => handleRejectProperty(property.id, property.title)}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                  >
                    <XCircle className="w-4 h-4" />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
