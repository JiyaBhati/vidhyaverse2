import React, { useState } from 'react';
import { Calendar, Users, CheckCircle, XCircle, Clock, Download, Filter } from 'lucide-react';

const students = [
  { id: 1, name: 'Emma Wilson', status: 'present', avatar: 'EW', checkedIn: '08:30 AM' },
  { id: 2, name: 'John Smith', status: 'present', avatar: 'JS', checkedIn: '08:25 AM' },
  { id: 3, name: 'Sarah Johnson', status: 'absent', avatar: 'SJ', checkedIn: null },
  { id: 4, name: 'Michael Brown', status: 'present', avatar: 'MB', checkedIn: '08:32 AM' },
  { id: 5, name: 'Emily Davis', status: 'late', avatar: 'ED', checkedIn: '08:45 AM' },
  { id: 6, name: 'David Wilson', status: 'present', avatar: 'DW', checkedIn: '08:28 AM' },
  { id: 7, name: 'Lisa Anderson', status: 'present', avatar: 'LA', checkedIn: '08:30 AM' },
  { id: 8, name: 'Mark Taylor', status: 'absent', avatar: 'MT', checkedIn: null },
  { id: 9, name: 'Anna Martinez', status: 'present', avatar: 'AM', checkedIn: '08:27 AM' },
  { id: 10, name: 'James Lee', status: 'present', avatar: 'JL', checkedIn: '08:35 AM' },
];

const attendanceHistory = [
  { date: 'Dec 10, 2024', present: 28, absent: 2, late: 0, rate: 93.3 },
  { date: 'Dec 9, 2024', present: 30, absent: 0, late: 0, rate: 100 },
  { date: 'Dec 8, 2024', present: 27, absent: 2, late: 1, rate: 90 },
  { date: 'Dec 7, 2024', present: 29, absent: 1, late: 0, rate: 96.7 },
  { date: 'Dec 6, 2024', present: 28, absent: 1, late: 1, rate: 93.3 },
];

const statusColors = {
  present: { bg: 'bg-green-100', text: 'text-green-800', icon: CheckCircle, iconColor: 'text-green-600' },
  absent: { bg: 'bg-red-100', text: 'text-red-800', icon: XCircle, iconColor: 'text-red-600' },
  late: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: Clock, iconColor: 'text-yellow-600' }
};

function Attendance() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [view, setView] = useState<'daily' | 'history'>('daily');

  const presentCount = students.filter(s => s.status === 'present').length;
  const absentCount = students.filter(s => s.status === 'absent').length;
  const lateCount = students.filter(s => s.status === 'late').length;
  const attendanceRate = ((presentCount + lateCount) / students.length * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Attendance Management</h1>
          <p className="text-gray-600 mt-1">Track and manage student attendance in real-time</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export</span>
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Mark All Present
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-gray-800">{students.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Present</p>
              <p className="text-2xl font-bold text-green-600">{presentCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-red-50 rounded-lg">
              <XCircle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Absent</p>
              <p className="text-2xl font-bold text-red-600">{absentCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Attendance Rate</p>
              <p className="text-2xl font-bold text-purple-600">{attendanceRate}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="flex rounded-lg border border-gray-300">
              <button
                onClick={() => setView('daily')}
                className={`px-4 py-2 rounded-l-lg transition-colors ${
                  view === 'daily' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                Daily View
              </button>
              <button
                onClick={() => setView('history')}
                className={`px-4 py-2 rounded-r-lg transition-colors ${
                  view === 'history' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                History
              </button>
            </div>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {view === 'daily' ? (
        // Daily Attendance View
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Today's Attendance</h3>
            <p className="text-gray-600 mt-1">
              {new Date(selectedDate).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {students.map((student) => {
                const statusConfig = statusColors[student.status as keyof typeof statusColors];
                const StatusIcon = statusConfig.icon;
                
                return (
                  <div key={student.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                        {student.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-gray-800">{student.name}</p>
                        {student.checkedIn && (
                          <p className="text-sm text-gray-500">Checked in: {student.checkedIn}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.text}`}>
                        <StatusIcon className={`h-3 w-3 mr-1 ${statusConfig.iconColor}`} />
                        {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
                      </span>
                      <select 
                        value={student.status}
                        className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500"
                      >
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                        <option value="late">Late</option>
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        // Attendance History View
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Attendance History</h3>
            <p className="text-gray-600 mt-1">Past attendance records and trends</p>
          </div>
          
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Present</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Absent</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Late</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Rate</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Visual</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceHistory.map((record, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-medium text-gray-800">{record.date}</td>
                      <td className="py-4 px-4">
                        <span className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-green-600 font-medium">{record.present}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="flex items-center space-x-2">
                          <XCircle className="h-4 w-4 text-red-600" />
                          <span className="text-red-600 font-medium">{record.absent}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-yellow-600" />
                          <span className="text-yellow-600 font-medium">{record.late}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`font-medium ${record.rate >= 95 ? 'text-green-600' : record.rate >= 85 ? 'text-yellow-600' : 'text-red-600'}`}>
                          {record.rate}%
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${record.rate >= 95 ? 'bg-green-500' : record.rate >= 85 ? 'bg-yellow-500' : 'bg-red-500'}`}
                            style={{ width: `${record.rate}%` }}
                          ></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Attendance;