import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ManageUsers } from './components/ManageUsers';
import { PlatformAnalytics } from './components/PlatformAnalytics';
import { ManageProperties } from './components/ManageProperties';
import { ManageCompanies } from './components/ManageCompanies';
import { Feedbacks } from './components/Feedbacks';
import { Requests } from './components/Requests';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'users':
        return <ManageUsers />;
      case 'analytics':
        return <PlatformAnalytics />;
      case 'properties':
        return <ManageProperties />;
      case 'companies':
        return <ManageCompanies />;
      case 'feedbacks':
        return <Feedbacks />;
      case 'requests':
        return <Requests />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="flex-1 overflow-auto">
        {renderPage()}
      </div>
    </div>
  );
}
