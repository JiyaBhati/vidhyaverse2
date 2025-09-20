import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Users, Award, Clock, BookOpen, Download, Calendar } from 'lucide-react';

const performanceData = [
  { month: 'Sep', math: 82, science: 78, english: 85, history: 76 },
  { month: 'Oct', math: 85, science: 82, english: 87, history: 79 },
  { month: 'Nov', math: 88, science: 85, english: 89, history: 82 },
  { month: 'Dec', math: 90, science: 88, english: 92, history: 85 },
];

const attendanceData = [
  { day: 'Mon', week1: 28, week2: 30, week3: 29, week4: 27 },
  { day: 'Tue', week1: 30, week2: 29, week3: 30, week4: 28 },
  { day: 'Wed', week1: 27, week2: 28, week3: 26, week4: 29 },
  { day: 'Thu', week1: 29, week2: 30, week3: 28, week4: 30 },
  { day: 'Fri', week1: 26, week2: 27, week3: 25, week4: 26 },
];

const gradeDistribution = [
  { name: 'A', value: 40, color: '#10B981' },
  { name: 'B', value: 30, color: '#3B82F6' },
  { name: 'C', value: 20, color: '#F59E0B' },
  { name: 'D', value: 8, color: '#EF4444' },
  { name: 'F', value: 2, color: '#6B7280' },
];

const engagementData = [
  { subject: 'Mathematics', participation: 85, homework: 92, quizzes: 88 },
  { subject: 'Science', participation: 78, homework: 85, quizzes: 82 },
  { subject: 'English', participation: 92, homework: 89, quizzes: 94 },
  { subject: 'History', participation: 74, homework: 80, quizzes: 77 },
];

const weeklyTrend = [
  { week: 'Week 1', assignments: 45, submissions: 42, grades: 38 },
  { week: 'Week 2', assignments: 52, submissions: 49, grades: 46 },
  { week: 'Week 3', assignments: 48, submissions: 46, grades: 43 },
  { week: 'Week 4', assignments: 55, submissions: 52, grades: 49 },
];

function Analytics() {
  const [timeRange, setTimeRange] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('performance');

  const metrics = [
    { id: 'performance', label: 'Academic Performance', icon: Award },
    { id: 'attendance', label: 'Attendance Trends', icon: Users },
    { id: 'engagement', label: 'Student Engagement', icon: BookOpen },
    { id: 'assignments', label: 'Assignment Analytics', icon: Clock },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Analytics Dashboard</h1>
          <p className="text-gray-600 mt-1">Comprehensive insights into classroom performance and trends</p>
        </div>
        <div className="flex space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Class Average</p>
              <p className="text-3xl font-bold text-gray-800">87.2%</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+3.2% vs last month</span>
              </div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Award className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Attendance Rate</p>
              <p className="text-3xl font-bold text-gray-800">94.8%</p>
              <div className="flex items-center mt-2">
                <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                <span className="text-sm text-red-600">-1.1% vs last month</span>
              </div>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Assignment Completion</p>
              <p className="text-3xl font-bold text-gray-800">91.5%</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2.8% vs last month</span>
              </div>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <BookOpen className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Students</p>
              <p className="text-3xl font-bold text-gray-800">28</p>
              <div className="flex items-center mt-2">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600">+2 new enrollments</span>
              </div>
            </div>
            <div className="p-3 bg-orange-50 rounded-lg">
              <Clock className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Metric Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-wrap gap-2">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <button
                key={metric.id}
                onClick={() => setSelectedMetric(metric.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                  selectedMetric === metric.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{metric.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Analytics Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {selectedMetric === 'performance' && (
          <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Subject Performance Trends</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="math" stroke="#3B82F6" strokeWidth={2} name="Mathematics" />
                  <Line type="monotone" dataKey="science" stroke="#10B981" strokeWidth={2} name="Science" />
                  <Line type="monotone" dataKey="english" stroke="#F59E0B" strokeWidth={2} name="English" />
                  <Line type="monotone" dataKey="history" stroke="#EF4444" strokeWidth={2} name="History" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Grade Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={gradeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {gradeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center mt-4 space-x-6">
                {gradeDistribution.map((grade) => (
                  <div key={grade.name} className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: grade.color }}></div>
                      <span className="text-lg font-bold">{grade.name}</span>
                    </div>
                    <span className="text-sm text-gray-600">{grade.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {selectedMetric === 'attendance' && (
          <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Weekly Attendance Comparison</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="week1" fill="#3B82F6" name="Week 1" />
                  <Bar dataKey="week2" fill="#10B981" name="Week 2" />
                  <Bar dataKey="week3" fill="#F59E0B" name="Week 3" />
                  <Bar dataKey="week4" fill="#EF4444" name="Week 4" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Attendance Insights</h3>
              <div className="space-y-4">
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-medium text-green-800 mb-2">Best Attendance Day</h4>
                  <p className="text-green-700">Tuesday with 96.5% average attendance</p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <h4 className="font-medium text-yellow-800 mb-2">Needs Attention</h4>
                  <p className="text-yellow-700">Friday shows declining trend (89.2% this week)</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-medium text-blue-800 mb-2">Perfect Attendance</h4>
                  <p className="text-blue-700">8 students maintained perfect attendance this month</p>
                </div>
              </div>
            </div>
          </>
        )}

        {selectedMetric === 'engagement' && (
          <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Engagement by Subject</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="subject" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="participation" fill="#3B82F6" name="Class Participation" />
                  <Bar dataKey="homework" fill="#10B981" name="Homework Completion" />
                  <Bar dataKey="quizzes" fill="#F59E0B" name="Quiz Performance" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Engagement Metrics</h3>
              <div className="space-y-4">
                {engagementData.map((subject, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-medium text-gray-800 mb-3">{subject.subject}</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Participation</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${subject.participation}%` }}></div>
                          </div>
                          <span className="text-sm font-medium">{subject.participation}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Homework</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{ width: `${subject.homework}%` }}></div>
                          </div>
                          <span className="text-sm font-medium">{subject.homework}%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Quizzes</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${subject.quizzes}%` }}></div>
                          </div>
                          <span className="text-sm font-medium">{subject.quizzes}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {selectedMetric === 'assignments' && (
          <>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Assignment Workflow</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={weeklyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="assignments" stackId="1" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} name="Assignments Created" />
                  <Area type="monotone" dataKey="submissions" stackId="2" stroke="#10B981" fill="#10B981" fillOpacity={0.6} name="Submissions" />
                  <Area type="monotone" dataKey="grades" stackId="3" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} name="Graded" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Assignment Analytics</h3>
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">15</p>
                    <p className="text-sm text-blue-700">Active Assignments</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">92%</p>
                    <p className="text-sm text-green-700">Submission Rate</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Average Completion Time</span>
                    <span className="font-medium">2.3 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Late Submissions</span>
                    <span className="font-medium text-red-600">8%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Average Grade</span>
                    <span className="font-medium text-green-600">87.4%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Revision Requests</span>
                    <span className="font-medium">12</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Performers</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Emma Wilson</span>
              <span className="font-medium text-green-600">95.2%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Sarah Johnson</span>
              <span className="font-medium text-green-600">93.8%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Michael Brown</span>
              <span className="font-medium text-green-600">91.5%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Improvement Needed</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">David Wilson</span>
              <span className="font-medium text-yellow-600">68.3%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Lisa Anderson</span>
              <span className="font-medium text-yellow-600">72.1%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">James Lee</span>
              <span className="font-medium text-yellow-600">74.5%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Achievements</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <Award className="h-5 w-5 text-yellow-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-800">Class average improved by 3.2%</p>
                <p className="text-xs text-gray-500">This month</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Users className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-800">8 students perfect attendance</p>
                <p className="text-xs text-gray-500">This month</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <BookOpen className="h-5 w-5 text-green-500 mt-0.5" />
              <div>
                <p className="text-sm text-gray-800">92% assignment completion rate</p>
                <p className="text-xs text-gray-500">Best in semester</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;