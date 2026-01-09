import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { coursesAPI, enrollmentsAPI } from '../services/api';
import { mockCourses, getFeaturedCourses } from '../utils/mockCourses';
import CourseCard from './CourseCard';
import { SkeletonStats, SkeletonCourseGrid } from './SkeletonLoader';
import { 
  BookOpen, 
  Users, 
  TrendingUp, 
  Clock,
  Star,
  CheckCircle,
  Search,
  Filter,
  BarChart3,
  Award,
  Calendar,
  Target
} from 'lucide-react';
import toast from 'react-hot-toast';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [availableCourses, setAvailableCourses] = useState([]);
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const categories = [
    { value: 'all', label: 'All Courses', icon: BookOpen },
    { value: 'programming', label: 'Programming', icon: Target },
    { value: 'design', label: 'Design', icon: Award },
    { value: 'business', label: 'Business', icon: TrendingUp },
    { value: 'marketing', label: 'Marketing', icon: BarChart3 },
    { value: 'data-science', label: 'Data Science', icon: Target },
    { value: 'photography', label: 'Photography', icon: Award },
    { value: 'music', label: 'Music', icon: Award }
  ];

  useEffect(() => {
    fetchStudentData();
  }, [user]);

  const fetchStudentData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Try to fetch from API first
      try {
        const [enrollmentsRes, coursesRes, featuredRes] = await Promise.all([
          enrollmentsAPI.getMyEnrollments(),
          coursesAPI.getAllCourses({ published: true }),
          coursesAPI.getAllCourses({ published: true, featured: true, limit: 6 })
        ]);
        
        const enrollments = enrollmentsRes.data.data || [];
        const courses = coursesRes.data.data || [];
        const featuredCourses = featuredRes.data.data || [];
        
        setEnrolledCourses(enrollments);
        setAvailableCourses(courses.filter(course => 
          !enrollments.some(enrollment => enrollment.courseId._id === course._id)
        ));
        setFeaturedCourses(featuredCourses);
        
        // Calculate student stats
        const completedCourses = enrollments.filter(e => e.progress === 100).length;
        const totalHours = enrollments.reduce((acc, e) => acc + (e.courseId?.duration || 0), 0);
        const avgProgress = enrollments.length > 0 
          ? Math.round(enrollments.reduce((acc, e) => acc + e.progress, 0) / enrollments.length)
          : 0;
        
        setStats({
          enrolledCourses: enrollments.length,
          completedCourses,
          inProgress: enrollments.length - completedCourses,
          totalHours,
          avgProgress
        });
      } catch (apiError) {
        console.log('API not available, using mock data:', apiError);
        
        // Use mock data for demonstration
        const featured = getFeaturedCourses();
        const available = mockCourses.filter(course => !course.isFeatured);
        
        setEnrolledCourses([]); // No enrollments in demo
        setAvailableCourses(available);
        setFeaturedCourses(featured);
        
        setStats({
          enrolledCourses: 0,
          completedCourses: 0,
          inProgress: 0,
          totalHours: 0,
          avgProgress: 0
        });
      }
    } catch (error) {
      console.error('Error fetching student data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  }, [user]);

  const handleEnrollmentChange = useCallback((courseId, isEnrolled) => {
    if (isEnrolled) {
      // Refresh enrolled courses
      fetchStudentData();
    }
  }, [fetchStudentData]);

  const filteredAvailableCourses = useMemo(() => {
    let filtered = availableCourses;
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Sorting
    switch (sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'popular':
        filtered.sort((a, b) => (b.enrolledStudents?.length || 0) - (a.enrolledStudents?.length || 0));
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    
    return filtered;
  }, [availableCourses, selectedCategory, searchTerm, sortBy]);

  const renderStudentStats = useMemo(() => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 bg-blue-100 rounded-full">
            <BookOpen className="h-6 w-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Enrolled Courses</p>
            <p className="text-2xl font-bold text-gray-900">{stats.enrolledCourses || 0}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 bg-green-100 rounded-full">
            <CheckCircle className="h-6 w-6 text-green-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Completed</p>
            <p className="text-2xl font-bold text-gray-900">{stats.completedCourses || 0}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 bg-yellow-100 rounded-full">
            <Clock className="h-6 w-6 text-yellow-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Learning Hours</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalHours || 0}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center">
          <div className="p-3 bg-purple-100 rounded-full">
            <img src="/images/achievement-badge.jpg" alt="Achievements" className="h-6 w-6" />
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-gray-600">Achievements</p>
            <p className="text-2xl font-bold text-gray-900">{stats.achievements || 0}</p>
          </div>
        </div>
      </div>
    </div>
  ), [stats]);

  const renderProgressOverview = useMemo(() => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-gray-900">Learning Progress Overview</h3>
        <div className="flex items-center text-sm text-gray-600">
          <Target className="h-4 w-4 mr-1" />
          Average Progress: {stats.avgProgress || 0}%
        </div>
      </div>
      
      {enrolledCourses.length > 0 ? (
        <div className="space-y-4">
          <div className="mb-6">
            <img src="/images/progress-chart.jpg" alt="Progress Chart" className="w-full h-32 object-cover rounded-lg"/>
          </div>
          {enrolledCourses.slice(0, 5).map((enrollment) => (
            <div key={enrollment._id} className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {enrollment.courseId?.title}
                  </h4>
                  <span className="text-sm text-gray-600 ml-2">
                    {enrollment.progress || 0}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${enrollment.progress || 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <img src="/images/learning-path.jpg" alt="Learning Path" className="w-full h-32 object-cover rounded-lg mb-4"/>
          <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-2 text-sm text-gray-600">No courses enrolled yet</p>
        </div>
      )}
    </div>
  ), [enrolledCourses, stats.avgProgress]);

  if (loading) {
    return (
      <div className="space-y-6">
        <SkeletonStats />
        <SkeletonCourseGrid />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="relative bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/dashboard-banner.jpg" alt="Dashboard Banner" className="w-full h-full object-cover opacity-20"/>
        </div>
        <div className="relative p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Welcome back, {user?.name}! 👋
              </h1>
              <p className="text-primary-100">
                Continue your learning journey and achieve your goals
              </p>
            </div>
            <div className="hidden md:block">
              <Calendar className="h-12 w-12 text-primary-200" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      {renderStudentStats}

      {/* Progress Overview */}
      {renderProgressOverview}

      {/* My Enrolled Courses */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">My Enrolled Courses</h3>
        </div>
        <div className="p-6">
          {enrolledCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((enrollment) => (
                <CourseCard
                  key={enrollment._id}
                  course={enrollment.courseId}
                  enrolled={true}
                  progress={enrollment.progress || 0}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No courses yet</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by enrolling in a course below.</p>
            </div>
          )}
        </div>
      </div>

      {/* Featured Courses */}
      {featuredCourses.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <Star className="h-5 w-5 text-yellow-400 mr-2" />
                Featured Courses
              </h3>
              <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
                View All
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.map((course) => (
                <CourseCard
                  key={course._id}
                  course={course}
                  onEnrollmentChange={(courseId, enrolled) => {
                    if (enrolled) {
                      setAvailableCourses(prev => prev.filter(c => c._id !== courseId));
                      setEnrolledCourses(prev => [...prev, {
                        _id: `temp-${courseId}`,
                        courseId: course,
                        progress: 0
                      }]);
                    }
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Course Categories Showcase */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Explore Categories</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.slice(1).map((category) => {
              const categoryCourses = mockCourses.filter(course => course.category === category.value);
              const CategoryIcon = category.icon;
              return (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className="p-4 border rounded-lg hover:shadow-md transition-shadow text-center group"
                >
                  <div className="mx-auto w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mb-3 group-hover:from-primary-200 group-hover:to-primary-300 transition-colors">
                    <CategoryIcon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h4 className="font-medium text-gray-900 mb-1">{category.label}</h4>
                  <p className="text-sm text-gray-600">{categoryCourses.length} courses</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Available Courses */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <h3 className="text-lg font-medium text-gray-900">Available Courses</h3>
            <div className="mt-3 sm:mt-0 flex flex-wrap gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                {categories.map(category => {
                  const CategoryIcon = category.icon;
                  return (
                    <button
                      key={category.value}
                      onClick={() => setSelectedCategory(category.value)}
                      className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        selectedCategory === category.value
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <CategoryIcon className="h-4 w-4 mr-1" />
                      {category.label}
                    </button>
                  );
                })}
              </div>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="recent">Recently Added</option>
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
        <div className="p-6">
          {filteredAvailableCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAvailableCourses.map((course) => (
                <CourseCard
                  key={course._id}
                  course={course}
                  enrolled={false}
                  onEnrollmentChange={handleEnrollmentChange}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No courses found</h3>
              <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Certificate Preview */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Your Certificates</h3>
        </div>
        <div className="p-6">
          <div className="text-center">
            <img src="/images/certificate-preview.jpg" alt="Certificate Preview" className="w-full max-w-md mx-auto h-48 object-contain rounded-lg shadow-md mb-4"/>
            <h4 className="text-lg font-medium text-gray-900 mb-2">Earn Certificates</h4>
            <p className="text-gray-600 mb-4">Complete courses to earn recognized certificates and boost your career</p>
            <div className="text-sm text-gray-500">
              <p>🏆 Complete all lessons and assessments</p>
              <p>📜 Downloadable PDF certificates</p>
              <p>🔗 Shareable on LinkedIn and resume</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
