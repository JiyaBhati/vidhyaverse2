import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import StatCard from '../components/StatCard';
import { Users, BookOpen, ClipboardCheck, TrendingUp, Calendar, Clock, Award, AlertCircle } from 'lucide-react';

const attendanceData = [
  { day: 'Mon', present: 28, absent: 2 },
  { day: 'Tue', present: 30, absent: 0 },
  { day: 'Wed', present: 27, absent: 3 },
  { day: 'Thu', present: 29, absent: 1 },
  { day: 'Fri', present: 26, absent: 4 },
];

const performanceData = [
  { subject: 'Math', average: 85 },
  { subject: 'Science', average: 78 },
  { subject: 'English', average: 82 },
  { subject: 'History', average: 76 },
];

const gradeDistribution = [
  { name: 'A', value: 12, color: '#10B981' },
  { name: 'B', value: 8, color: '#3B82F6' },
  { name: 'C', value: 6, color: '#F59E0B' },
  { name: 'D', value: 3, color: '#EF4444' },
  { name: 'F', value: 1, color: '#6B7280' },
];

const upcomingTasks = [
  { id: 1, task: 'Grade Math Quiz 3', due: '2 hours', type: 'quiz', urgent: true },
  { id: 2, task: 'Prepare Science Lab', due: '1 day', type: 'preparation', urgent: false },
  { id: 3, task: 'Parent-Teacher Conference', due: '3 days', type: 'meeting', urgent: false },
  { id: 4, task: 'Submit Monthly Report', due: '5 days', type: 'admin', urgent: true },
];

function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Welcome back, Mrs. Johnson. Here's what's happening in your classroom.</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Create Assignment
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            View Reports
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={30}
          change="+2 this month"
          changeType="positive"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Active Assignments"
          value={8}
          change="2 due today"
          changeType="neutral"
          icon={BookOpen}
          color="green"
        />
        <StatCard
          title="Avg. Class Score"
          value="84%"
          change="+3% from last week"
          changeType="positive"
          icon={TrendingUp}
          color="purple"
        />
        <StatCard
          title="Attendance Rate"
          value="93%"
          change="-2% from yesterday"
          changeType="negative"
          icon={ClipboardCheck}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Attendance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Weekly Attendance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="present" fill="#10B981" name="Present" />
              <Bar dataKey="absent" fill="#EF4444" name="Absent" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Subject Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Subject Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="average" stroke="#3B82F6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Grade Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={gradeDistribution}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={80}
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
          <div className="flex justify-center mt-4 space-x-4">
            {gradeDistribution.map((grade) => (
              <div key={grade.name} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: grade.color }}></div>
                <span className="text-sm text-gray-600">{grade.name}: {grade.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Tasks */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Tasks</h3>
          <div className="space-y-3">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {task.urgent ? (
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  ) : (
                    <Clock className="h-5 w-5 text-gray-400" />
                  )}
                  <div>
                    <p className="font-medium text-gray-800">{task.task}</p>
                    <p className="text-sm text-gray-600 capitalize">{task.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${task.urgent ? 'text-red-600' : 'text-gray-600'}`}>
                    Due in {task.due}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <Award className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-800">Emma Wilson submitted Math Assignment #5</p>
              <p className="text-sm text-gray-500">2 minutes ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <ClipboardCheck className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <p className="text-gray-800">Attendance recorded for Period 3 - Biology</p>
              <p className="text-sm text-gray-500">15 minutes ago</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <Calendar className="h-4 w-4 text-purple-600" />
            </div>
            <div>
              <p className="text-gray-800">Science Quiz scheduled for tomorrow at 10:00 AM</p>
              <p className="text-sm text-gray-500">1 hour ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;