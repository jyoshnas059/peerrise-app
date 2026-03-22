import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';

import Dashboard from './components/Dashboard/Dashboard';
import RoleSelection from './components/Auth/RoleSelection';
import BrowseCourses from './components/Courses/BrowseCourses';
import MyCourses from './components/Courses/MyCourses';
import CourseDetail from './components/Courses/CourseDetail';
import FindMentor from './components/Mentors/FindMentor';
import MentorDetail from './components/Mentors/MentorDetail';
import MentorDashboard from './components/Mentors/MentorDashboard';
import Chatbot from './components/Chatbot/Chatbot';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  
  return <>{children}</>;
};

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading application...</div>;
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
      <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
      <Route path="/role-selection" element={!user ? <Navigate to="/login" /> : <RoleSelection />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route path="/browse-courses" element={<ProtectedRoute><BrowseCourses /></ProtectedRoute>} />
      <Route path="/my-courses" element={<ProtectedRoute><MyCourses /></ProtectedRoute>} />
      <Route path="/courses/:id" element={<ProtectedRoute><CourseDetail /></ProtectedRoute>} />
      <Route path="/find-mentor" element={<ProtectedRoute><FindMentor /></ProtectedRoute>} />
      <Route path="/mentor/:id" element={<ProtectedRoute><MentorDetail /></ProtectedRoute>} />
      <Route path="/my-mentees" element={<ProtectedRoute><MentorDashboard /></ProtectedRoute>} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
        <Chatbot />
      </Router>
    </AuthProvider>
  );
}

export default App;
