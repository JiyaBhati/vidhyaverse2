import React, { useState } from 'react';
import { Calendar, Clock, Plus, MapPin, Users, BookOpen, Edit, Trash2 } from 'lucide-react';

const scheduleData = [
  {
    id: 1,
    subject: 'Mathematics - Algebra',
    time: '08:00 - 09:30',
    room: 'Room 101',
    students: 30,
    day: 'Monday',
    color: 'bg-blue-500'
  },
  {
    id: 2,
    subject: 'Chemistry Lab',
    time: '10:00 - 11:30',
    room: 'Lab 203',
    students: 25,
    day: 'Monday',
    color: 'bg-green-500'
  },
  {
    id: 3,
    subject: 'English Literature',
    time: '13:00 - 14:30',
    room: 'Room 105',
    students: 32,
    day: 'Monday',
    color: 'bg-purple-500'
  },
  {
    id: 4,
    subject: 'Mathematics - Geometry',
    time: '09:00 - 10:30',
    room: 'Room 101',
    students: 28,
    day: 'Tuesday',
    color: 'bg-blue-500'
  },
  {
    id: 5,
    subject: 'Physics',
    time: '11:00 - 12:30',
    room: 'Lab 201',
    students: 27,
    day: 'Tuesday',
    color: 'bg-yellow-500'
  },
  {
    id: 6,
    subject: 'Study Hall',
    time: '14:00 - 15:00',
    room: 'Library',
    students: 35,
    day: 'Tuesday',
    color: 'bg-gray-500'
  },
  {
    id: 7,
    subject: 'Chemistry Theory',
    time: '08:30 - 10:00',
    room: 'Room 102',
    students: 30,
    day: 'Wednesday',
    color: 'bg-green-500'
  },
  {
    id: 8,
    subject: 'Mathematics - Calculus',
    time: '10:30 - 12:00',
    room: 'Room 101',
    students: 24,
    day: 'Wednesday',
    color: 'bg-blue-500'
  },
  {
    id: 9,
    subject: 'English Composition',
    time: '13:30 - 15:00',
    room: 'Room 105',
    students: 29,
    day: 'Wednesday',
    color: 'bg-purple-500'
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: 'Parent-Teacher Conference',
    date: 'Dec 15, 2024',
    time: '14:00 - 17:00',
    type: 'meeting',
    location: 'Conference Room A'
  },
  {
    id: 2,
    title: 'Science Fair Preparation',
    date: 'Dec 18, 2024',
    time: '15:00 - 16:30',
    type: 'event',
    location: 'Gymnasium'
  },
  {
    id: 3,
    title: 'Final Exam - Mathematics',
    date: 'Dec 20, 2024',
    time: '09:00 - 11:00',
    type: 'exam',
    location: 'Room 101'
  },
];

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

function Schedule() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [view, setView] = useState<'weekly' | 'daily'>('weekly');
  const [showAddModal, setShowAddModal] = useState(false);

  const getClassesForDay = (day: string) => {
    return scheduleData.filter(item => item.day === day);
  };

  const getClassAtTime = (day: string, time: string) => {
    return scheduleData.find(item => 
      item.day === day && item.time.startsWith(time)
    );
  };

  const formatTime = (timeString: string) => {
    const [start, end] = timeString.split(' - ');
    return { start, end };
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Class Schedule</h1>
          <p className="text-gray-600 mt-1">Manage your teaching schedule and upcoming events</p>
        </div>
        <div className="flex space-x-3">
          <div className="flex rounded-lg border border-gray-300">
            <button
              onClick={() => setView('weekly')}
              className={`px-4 py-2 rounded-l-lg transition-colors ${
                view === 'weekly' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Weekly View
            </button>
            <button
              onClick={() => setView('daily')}
              className={`px-4 py-2 rounded-r-lg transition-colors ${
                view === 'daily' ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              Daily View
            </button>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add Class</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Classes This Week</p>
              <p className="text-2xl font-bold text-gray-800">{scheduleData.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-50 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Students</p>
              <p className="text-2xl font-bold text-green-600">
                {scheduleData.reduce((sum, item) => sum + item.students, 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-50 rounded-lg">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Teaching Hours</p>
              <p className="text-2xl font-bold text-purple-600">22.5</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-50 rounded-lg">
              <Calendar className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Upcoming Events</p>
              <p className="text-2xl font-bold text-yellow-600">{upcomingEvents.length}</p>
            </div>
          </div>
        </div>
      </div>

      {view === 'weekly' ? (
        // Weekly Schedule View
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">Weekly Schedule</h3>
          <div className="overflow-x-auto">
            <div className="min-w-full">
              {/* Header */}
              <div className="grid grid-cols-6 gap-4 mb-4">
                <div className="font-medium text-gray-700 text-center py-2">Time</div>
                {days.map(day => (
                  <div key={day} className="font-medium text-gray-700 text-center py-2 border-b-2 border-gray-200">
                    {day}
                  </div>
                ))}
              </div>

              {/* Time Slots */}
              <div className="space-y-2">
                {timeSlots.map(time => (
                  <div key={time} className="grid grid-cols-6 gap-4 min-h-20">
                    <div className="flex items-center justify-center text-sm text-gray-600 border-r border-gray-200">
                      {time}
                    </div>
                    {days.map(day => {
                      const classItem = getClassAtTime(day, time);
                      return (
                        <div key={day} className="relative">
                          {classItem && (
                            <div className={`${classItem.color} text-white p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer`}>
                              <div className="text-sm font-medium mb-1">{classItem.subject}</div>
                              <div className="text-xs opacity-90 flex items-center space-x-1">
                                <MapPin className="h-3 w-3" />
                                <span>{classItem.room}</span>
                              </div>
                              <div className="text-xs opacity-90 flex items-center space-x-1 mt-1">
                                <Users className="h-3 w-3" />
                                <span>{classItem.students} students</span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Daily Schedule View
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">Daily Schedule</h3>
                  <select
                    value={selectedDay}
                    onChange={(e) => setSelectedDay(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {days.map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="p-6">
                <div className="space-y-4">
                  {getClassesForDay(selectedDay).map((classItem) => (
                    <div key={classItem.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className={`w-4 h-12 rounded ${classItem.color}`}></div>
                        <div>
                          <h4 className="font-medium text-gray-800">{classItem.subject}</h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{classItem.time}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span>{classItem.room}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="h-3 w-3" />
                              <span>{classItem.students} students</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {getClassesForDay(selectedDay).length === 0 && (
                    <div className="text-center py-12">
                      <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600">No classes scheduled for {selectedDay}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Today's Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Classes Today:</span>
                  <span className="font-medium">{getClassesForDay(selectedDay).length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Students:</span>
                  <span className="font-medium">
                    {getClassesForDay(selectedDay).reduce((sum, item) => sum + item.students, 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Teaching Hours:</span>
                  <span className="font-medium">{getClassesForDay(selectedDay).length * 1.5}h</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Events</h3>
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="p-3 border border-gray-200 rounded-lg">
                    <h4 className="font-medium text-gray-800">{event.title}</h4>
                    <div className="text-sm text-gray-600 mt-1">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center space-x-1 mt-1">
                        <Clock className="h-3 w-3" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-1 mt-1">
                        <MapPin className="h-3 w-3" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Class Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">Add New Class</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter subject name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Day</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    {days.map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Room</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Room 101"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                  <input
                    type="time"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                  <input
                    type="time"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Students</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="30"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Add Class
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Schedule;