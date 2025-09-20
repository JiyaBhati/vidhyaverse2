import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Quizzes from './pages/Quizzes';
import Attendance from './pages/Attendance';
import Tests from './pages/Tests';
import Homework from './pages/Homework';
import Students from './pages/Students';
import Analytics from './pages/Analytics';
import Schedule from './pages/Schedule';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/tests" element={<Tests />} />
          <Route path="/homework" element={<Homework />} />
          <Route path="/students" element={<Students />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/schedule" element={<Schedule />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;