import React, { useState } from 'react';
import { Plus, Search, Calendar, Clock, BookOpen, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const assignments = [
  {
    id: 1,
    title: 'Linear Equations Practice',
    subject: 'Mathematics',
    dueDate: '2024-12-18',
    assignedDate: '2024-12-10',
    totalStudents: 30,
    submitted: 22,
    graded: 18,
    avgScore: 85,
    status: 'Active'
  },
  {
    id: 2,
    title: 'Chemical Bonding Essay',
    subject: 'Chemistry',
    dueDate: '2024-12-20',
    assignedDate: '2024-12-12',
    totalStudents: 28,
    submitted: 15,
    graded: 0,
    avgScore: null,
    status: 'Active'
  },
  {
    id: 3,
    title: 'Shakespeare Analysis',
    subject: 'English',
    dueDate: '2024-12-15',
    assignedDate: '2024-12-01',
    totalStudents: 32,
    submitted: 32,
    graded: 32,
    avgScore: 92,
    status: 'Completed'
  },
];

const recentSubmissions = [
  {
    id: 1,
    student: 'Emma Wilson',
    assignment: 'Linear Equations Practice',
    submittedAt: '2 hours ago',
    status: 'submitted',
    score: null
  },
  {
    id: 2,
    student: 'John Smith',
    assignment: 'Chemical Bonding Essay',
    submittedAt: '5 hours ago',
    status: 'submitted',
    score: null
  },
  {
    id: 3,
    student: 'Sarah Johnson',
    assignment: 'Shakespeare Analysis',
    submittedAt: '1 day ago',
    status: 'graded',
    score: 94
  },
  {
    id: 4,
    student: 'Michael Brown',
    assignment: 'Linear Equations Practice',
    submittedAt: '1 day ago',
    status: 'graded',
    score: 87
  },
];

const upcomingDeadlines = [
  { assignment: 'Linear Equations Practice', dueIn: '3 days', subject: 'Mathematics', pending: 8 },
  { assignment: 'Chemical Bonding Essay', dueIn: '5 days', subject: 'Chemistry', pending: 13 },
  { assignment: 'Physics Lab Report', dueIn: '1 week', subject: 'Physics', pending: 25 },
];

function Homework() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState<'assignments' | 'submissions' | 'deadlines'>('assignments');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'graded': return <CheckCircle className="h-4 w-4 text-blue-600" />;
      case 'overdue': return <XCircle className="h-4 w-4 text-red-600" />;
      default: return <Clock className="h-4 w-4 text-yellow-600" />;
    }
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Homework Management</h1>
          <p className="text-gray-600 mt-1">Assign, track, and grade student homework assignments</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>Create Assignment</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Assignments</p>
              <p className="text-2xl font-bold text-gray-800">{assignments.filter(a => a.status === 'Active').length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Submissions Today</p>
              <p className="text-2xl font-bold text-green-600">12</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-50 rounded-lg">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending Grading</p>
              <p className="text-2xl font-bold text-yellow-600">8</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <AlertCircle className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Due This Week</p>
              <p className="text-2xl font-bold text-purple-600">2</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setSelectedTab('assignments')}
            className={`px-6 py-3 font-medium transition-colors ${
              selectedTab === 'assignments' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            All Assignments
          </button>
          <button
            onClick={() => setSelectedTab('submissions')}
            className={`px-6 py-3 font-medium transition-colors ${
              selectedTab === 'submissions' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Recent Submissions
          </button>
          <button
            onClick={() => setSelectedTab('deadlines')}
            className={`px-6 py-3 font-medium transition-colors ${
              selectedTab === 'deadlines' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Upcoming Deadlines
          </button>
        </div>
      </div>

      {selectedTab === 'assignments' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {assignments.map((assignment) => {
            const daysUntilDue = getDaysUntilDue(assignment.dueDate);
            const progressPercentage = (assignment.submitted / assignment.totalStudents) * 100;
            
            return (
              <div key={assignment.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">{assignment.title}</h3>
                    <p className="text-sm text-gray-600">{assignment.subject}</p>
                  </div>
                  <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                    assignment.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {assignment.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                    </div>
                    <span className={`font-medium ${
                      daysUntilDue < 0 ? 'text-red-600' : daysUntilDue <= 3 ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      {daysUntilDue < 0 ? `${Math.abs(daysUntilDue)} days overdue` : 
                       daysUntilDue === 0 ? 'Due today' : 
                       `${daysUntilDue} days left`}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Submissions:</span>
                    <span className="font-medium">{assignment.submitted}/{assignment.totalStudents}</span>
                  </div>
                  
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${progressPercentage === 100 ? 'bg-green-500' : 'bg-blue-500'}`}
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                    <span className="text-gray-600">Graded: {assignment.graded}/{assignment.submitted}</span>
                    {assignment.avgScore && (
                      <span className={`font-medium ${assignment.avgScore >= 85 ? 'text-green-600' : assignment.avgScore >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>
                        Avg: {assignment.avgScore}%
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex justify-between mt-4 pt-4 border-t border-gray-100">
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View Details
                  </button>
                  <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                    Grade Submissions
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedTab === 'submissions' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Recent Submissions</h3>
            <p className="text-gray-600 mt-1">Latest homework submissions from students</p>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {recentSubmissions.map((submission) => (
                <div key={submission.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                      {submission.student.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{submission.student}</p>
                      <p className="text-sm text-gray-600">{submission.assignment}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{submission.submittedAt}</p>
                      {submission.score && (
                        <p className={`text-sm font-medium ${submission.score >= 85 ? 'text-green-600' : submission.score >= 70 ? 'text-yellow-600' : 'text-red-600'}`}>
                          Score: {submission.score}%
                        </p>
                      )}
                    </div>
                    {getStatusIcon(submission.status)}
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      {submission.status === 'graded' ? 'Review' : 'Grade'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'deadlines' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Upcoming Deadlines</h3>
            <p className="text-gray-600 mt-1">Monitor assignment deadlines and pending submissions</p>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-yellow-50 rounded-lg">
                      <AlertCircle className="h-6 w-6 text-yellow-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{deadline.assignment}</p>
                      <p className="text-sm text-gray-600">{deadline.subject}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-medium text-gray-800">Due in {deadline.dueIn}</p>
                    <p className="text-sm text-red-600">{deadline.pending} students pending</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Create Assignment Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-90vh overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">Create New Assignment</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Title</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter assignment title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Mathematics</option>
                    <option>Science</option>
                    <option>English</option>
                    <option>History</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Total Points</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Description</label>
                <textarea
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter detailed assignment instructions..."
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Attach Files</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <BookOpen className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Click to upload files or drag and drop</p>
                  <p className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX up to 10MB</p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
              <button 
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Create Assignment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Homework;