import React from 'react';
import { BookOpen, Users, Award, BarChart3, Plus, User } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userRole: 'instructor' | 'student';
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab, userRole }) => {
  const instructorTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'create', label: 'Create Course', icon: Plus },
    { id: 'students', label: 'Students', icon: Users },
  ];

  const studentTabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'courses', label: 'My Courses', icon: BookOpen },
    { id: 'catalog', label: 'Course Catalog', icon: BookOpen },
    { id: 'certificates', label: 'Certificates', icon: Award },
  ];

  const tabs = userRole === 'instructor' ? instructorTabs : studentTabs;

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <BookOpen className="h-8 w-8 text-blue-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">EduPlatform</h1>
          </div>
          
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeTab === tab.id
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="h-4 w-4 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700">Alex Thompson</span>
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};