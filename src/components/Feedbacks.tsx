import { useState } from 'react';
import { Search, AlertTriangle, MessageSquare, CheckCircle, XCircle, Eye } from 'lucide-react';

export function Feedbacks() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const [feedbacks] = useState([
    {
      id: 1,
      type: 'Complaint',
      user: 'Abebe Kebede',
      subject: 'Misleading property listing',
      description: 'The property photos don\'t match the actual property. The listing shows a renovated apartment but it\'s in poor condition.',
      against: 'Sunshine Realty',
      status: 'Pending',
      priority: 'High',
      date: '2024-06-08',
      category: 'Property'
    },
    {
      id: 2,
      type: 'Feedback',
      user: 'Sara Mohammed',
      subject: 'Great platform!',
      description: 'I love using EthioNest. Found my dream home in just 2 weeks. The search filters are very helpful.',
      against: 'Platform',
      status: 'Resolved',
      priority: 'Low',
      date: '2024-06-07',
      category: 'General'
    },
    {
      id: 3,
      type: 'Complaint',
      user: 'John Smith',
      subject: 'Unresponsive agent',
      description: 'I\'ve been trying to contact the agent for 3 days but no response. Very unprofessional.',
      against: 'Urban Homes',
      status: 'In Progress',
      priority: 'Medium',
      date: '2024-06-06',
      category: 'Service'
    },
    {
      id: 4,
      type: 'Report',
      user: 'Fatima Ahmed',
      subject: 'Suspicious activity',
      description: 'This company is posting the same property with different prices on different listings.',
      against: 'Dream Homes',
      status: 'Pending',
      priority: 'High',
      date: '2024-06-08',
      category: 'Fraud'
    },
    {
      id: 5,
      type: 'Feedback',
      user: 'David Wilson',
      subject: 'Mobile app needed',
      description: 'It would be great to have a mobile app for easier property browsing on the go.',
      against: 'Platform',
      status: 'Resolved',
      priority: 'Low',
      date: '2024-06-05',
      category: 'Feature Request'
    },
    {
      id: 6,
      type: 'Complaint',
      user: 'Marta Tesfaye',
      subject: 'Hidden fees',
      description: 'The company added unexpected fees that were not mentioned in the initial listing.',
      against: 'Prime Properties',
      status: 'Pending',
      priority: 'High',
      date: '2024-06-08',
      category: 'Pricing'
    },
  ]);

  const handleResolve = (feedbackId: number, subject: string) => {
    if (confirm(`Mark as resolved: ${subject}?`)) {
      alert(`Feedback "${subject}" has been marked as resolved`);
    }
  };

  const handleDismiss = (feedbackId: number, subject: string) => {
    if (confirm(`Dismiss feedback: ${subject}?`)) {
      alert(`Feedback "${subject}" has been dismissed`);
    }
  };

  const filteredFeedbacks = feedbacks.filter(feedback => {
    const matchesSearch = feedback.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         feedback.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || feedback.type.toLowerCase() === filterType;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: feedbacks.length,
    pending: feedbacks.filter(f => f.status === 'Pending').length,
    inProgress: feedbacks.filter(f => f.status === 'In Progress').length,
    resolved: feedbacks.filter(f => f.status === 'Resolved').length,
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Feedbacks & Complaints</h1>
        <p className="text-gray-600">Moderate user activity and handle complaints</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <p className="text-gray-600 text-sm">Total Feedbacks</p>
          <p className="text-2xl mt-1">{stats.total}</p>
        </div>
        <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
          <p className="text-orange-700 text-sm">Pending</p>
          <p className="text-2xl text-orange-900 mt-1">{stats.pending}</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <p className="text-blue-700 text-sm">In Progress</p>
          <p className="text-2xl text-blue-900 mt-1">{stats.inProgress}</p>
        </div>
        <div className="bg-green-50 rounded-xl p-4 border border-green-200">
          <p className="text-green-700 text-sm">Resolved</p>
          <p className="text-2xl text-green-900 mt-1">{stats.resolved}</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by subject or user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4 border border-gray-100">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Types</option>
            <option value="complaint">Complaints</option>
            <option value="feedback">Feedback</option>
            <option value="report">Reports</option>
          </select>
        </div>
      </div>

      {/* Feedbacks List */}
      <div className="space-y-4">
        {filteredFeedbacks.map((feedback) => (
          <div key={feedback.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4 flex-1">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  feedback.type === 'Complaint' ? 'bg-red-100' :
                  feedback.type === 'Report' ? 'bg-orange-100' :
                  'bg-blue-100'
                }`}>
                  {feedback.type === 'Complaint' ? (
                    <AlertTriangle className={`w-6 h-6 ${
                      feedback.type === 'Complaint' ? 'text-red-600' : 'text-orange-600'
                    }`} />
                  ) : (
                    <MessageSquare className="w-6 h-6 text-blue-600" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-lg mb-1">{feedback.subject}</h3>
                      <p className="text-sm text-gray-600">
                        By {feedback.user} • Against: {feedback.against}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        feedback.priority === 'High' ? 'bg-red-100 text-red-700' :
                        feedback.priority === 'Medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {feedback.priority} Priority
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        feedback.status === 'Resolved' ? 'bg-green-100 text-green-700' :
                        feedback.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {feedback.status}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-3">{feedback.description}</p>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="px-2 py-1 bg-gray-100 rounded">{feedback.category}</span>
                    <span>•</span>
                    <span>{feedback.date}</span>
                  </div>
                </div>
              </div>
            </div>

            {feedback.status !== 'Resolved' && (
              <div className="flex gap-2 pt-4 border-t border-gray-100">
                <button 
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  title="View Details"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
                <button 
                  onClick={() => handleResolve(feedback.id, feedback.subject)}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />
                  Resolve
                </button>
                <button 
                  onClick={() => handleDismiss(feedback.id, feedback.subject)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  <XCircle className="w-4 h-4" />
                  Dismiss
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
