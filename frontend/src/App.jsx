import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './routes/ProtectedRoute';

// Lazy load pages for better performance
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const LandingPage = lazy(() => import('./pages/LandingPage'));
const CoursesPage = lazy(() => import('./pages/CoursesPage'));
const OffersPage = lazy(() => import('./pages/OffersPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const LessonViewer = lazy(() => import('./components/LessonViewer'));

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main>
            <Suspense fallback={
              <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
              </div>
            }>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/offers" element={<OffersPage />} />
                <Route path="/about" element={<AboutPage />} />
              
              {/* Protected Routes */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                }
              />
              
              {/* Student Routes */}
              <Route
                path="/courses/:id/learn/:lessonId"
                element={
                  <ProtectedRoute>
                    <LessonViewer />
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/courses/:id"
                element={
                  <ProtectedRoute>
                    {/* <CourseDetailPage /> */}
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Course Detail Page</h1>
                        <p className="text-gray-600">This page will be implemented next</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    {/* <ProfilePage /> */}
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Profile Page</h1>
                        <p className="text-gray-600">This page will be implemented next</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                }
              />
              
              {/* Instructor Routes */}
              <Route
                path="/instructor/courses"
                element={
                  <ProtectedRoute requiredRole="instructor">
                    {/* <InstructorCoursesPage /> */}
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Instructor Courses Page</h1>
                        <p className="text-gray-600">This page will be implemented next</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/instructor/create-course"
                element={
                  <ProtectedRoute requiredRole="instructor">
                    {/* <CreateCoursePage /> */}
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Create Course Page</h1>
                        <p className="text-gray-600">This page will be implemented next</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                }
              />
              
              {/* Admin Routes */}
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute requiredRole="admin">
                    {/* <AdminUsersPage /> */}
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Users Page</h1>
                        <p className="text-gray-600">This page will be implemented next</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                }
              />
              
              <Route
                path="/admin/settings"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Settings Page</h1>
                        <p className="text-gray-600">This page will be implemented next</p>
                      </div>
                    </div>
                  </ProtectedRoute>
                }
              />
              
              {/* Catch-all route */}
              <Route
                path="*"
                element={
                  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
                      <p className="text-gray-600 mb-4">Page not found</p>
                      <button
                        onClick={() => (window.location.href = '/dashboard')}
                        className="btn btn-primary"
                      >
                        Go to Dashboard
                      </button>
                    </div>
                  </div>
                }
              />
              </Routes>
            </Suspense>
          </main>
          
          {/* Toast notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#4ade80',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 5000,
                iconTheme: {
                  primary: '#ef4444',
                  secondary: '#fff',
                },
              },
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
