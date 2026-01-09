import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { coursesAPI, enrollmentsAPI } from '../services/api';
import StudentDashboard from '../components/StudentDashboard';
import AdminDashboard from '../components/AdminDashboard';
import { 
  BookOpen, 
  Users, 
  TrendingUp, 
  Clock,
  Star,
  Play,
  CheckCircle,
  BarChart3,
  UserPlus,
  DollarSign
} from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();

  if (user?.role === 'student') {
    return <StudentDashboard />;
  }
  
  if (user?.role === 'admin') {
    return <AdminDashboard />;
  }
  
  if (user?.role === 'instructor') {
    // For now, show a simple instructor dashboard
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Instructor Dashboard</h1>
          <p className="text-gray-600">Your instructor dashboard is being prepared.</p>
        </div>
      </div>
    );
  }

  // Fallback for other roles or when user is not loaded
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Your role dashboard is being prepared.</p>
      </div>
    </div>
  );
};

export default DashboardPage;
