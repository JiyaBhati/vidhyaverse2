import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FileQuestion,
  Users,
  ClipboardCheck,
  BookOpen,
  Calendar,
  BarChart3,
  GraduationCap
} from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: FileQuestion, label: 'Quizzes', path: '/quizzes' },
  { icon: Users, label: 'Attendance', path: '/attendance' },
  { icon: ClipboardCheck, label: 'Tests', path: '/tests' },
  { icon: BookOpen, label: 'Homework', path: '/homework' },
  { icon: GraduationCap, label: 'Students', path: '/students' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Calendar, label: 'Schedule', path: '/schedule' },
];

function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-white shadow-lg min-h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-8">
          <GraduationCap className="h-8 w-8 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-800">ClassInsight</h1>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default Sidebar;