import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { coursesAPI } from '../services/api';
import CourseCard from '../components/CourseCard';
import { SkeletonCourseGrid } from '../components/SkeletonLoader';
import { mockCourses } from '../utils/mockCourses';
import { 
  BookOpen, 
  Users, 
  Award, 
  Clock,
  Star,
  Play,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Target,
  Zap,
  Loader2
} from 'lucide-react';

const LandingPage = () => {
  const { user } = useAuth();
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedCourses();
  }, []);

  const fetchFeaturedCourses = async () => {
    try {
      setLoading(true);
      const response = await coursesAPI.getAllCourses({ published: true, limit: 6 });
      const apiCourses = response.data.data || [];
      
      // If API has very few courses, supplement with mock featured courses
      if (apiCourses.length < 3) {
        const mockFeaturedCourses = mockCourses.filter(course => course.isFeatured && course.isPublished);
        const allCourses = [...apiCourses, ...mockFeaturedCourses];
        setFeaturedCourses(allCourses.slice(0, 6));
      } else {
        setFeaturedCourses(apiCourses);
      }
    } catch (error) {
      console.error('Error fetching featured courses:', error);
      // Fallback to mock data on error
      const mockFeaturedCourses = mockCourses.filter(course => course.isFeatured && course.isPublished);
      setFeaturedCourses(mockFeaturedCourses.slice(0, 6));
    } finally {
      setLoading(false);
    }
  };

  const scrollToCourses = () => {
    document.getElementById('featured-courses')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="relative hero-gradient text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute top-40 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-1/2 w-64 h-64 bg-white/10 rounded-full blur-2xl animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center animate-fadeInUp">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-md rounded-full px-4 py-2 mb-6 border border-white/30">
              <Award className="h-6 w-6 mr-2 text-yellow-300" />
              <span className="text-2xl font-bold">Premium Learning Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              <span className="block mb-2">Learn Without Limits</span>
              <span className="text-3xl md:text-4xl font-light text-primary-200">Transform Your Career Today</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-4xl mx-auto leading-relaxed">
              Access world-class courses from industry experts. Learn at your own pace with our comprehensive learning management system.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={scrollToCourses}
                className="group relative bg-white text-primary-700 hover:bg-gray-50 px-8 py-4 text-lg font-bold rounded-2xl shadow-glow hover:shadow-glow-lg transition-all duration-300 hover:scale-105 border-2 border-white/50"
              >
                <span className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Explore Courses
                </span>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              
              {user ? (
                <Link
                  to="/dashboard"
                  className="group relative glass-effect text-white hover:bg-white/20 px-8 py-4 text-lg font-bold rounded-2xl transition-all duration-300 hover:scale-105 border-2 border-white/30"
                >
                  <span className="flex items-center">
                    <Target className="h-5 w-5 mr-2" />
                    Go to Dashboard
                  </span>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent-600 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="group relative bg-gradient-to-r from-accent-600 to-primary-600 text-white hover:from-accent-700 hover:to-primary-700 px-8 py-4 text-lg font-bold rounded-2xl shadow-large hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <span className="flex items-center">
                    <Zap className="h-5 w-5 mr-2" />
                    Get Started Free
                  </span>
                  <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </Link>
              )}
            </div>
          </div>
        </div>
        
        {/* Enhanced Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-32 text-primary-50/30" preserveAspectRatio="none" viewBox="0 0 1440 120">
            <path fill="currentColor" d="M0,60 C320,120 640,90 960,60 C1280,30 1440,60 L1440,120 L0,120 Z" opacity="0.3"/>
            <path fill="currentColor" d="M0,80 C240,100 480,80 720,60 C960,40 1200,50 1440,80 L1440,120 L0,120 Z" opacity="0.2"/>
          </svg>
        </div>
      </section>

      {/* Platform Highlights */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-gradient-to-r from-primary-100 to-accent-100 rounded-full px-6 py-3 mb-6 border border-primary-200/60">
              <Star className="h-6 w-6 mr-2 text-primary-600 fill-current" />
              <span className="text-2xl font-bold gradient-text">Platform Features</span>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Experience the future of online learning with our cutting-edge platform designed for your success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="feature-card group animate-slideInLeft" style={{ animationDelay: '0.1s' }}>
              <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-accent-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Users className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-accent-600 group-hover:bg-clip-text transition-all duration-300">
                Expert Instructors
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">Learn from industry professionals with real-world experience and proven track records</p>
              <div className="flex items-center text-primary-600 font-semibold">
                <CheckCircle className="h-5 w-5 mr-2" />
                Industry Veterans
              </div>
            </div>
            
            <div className="feature-card group animate-slideInLeft" style={{ animationDelay: '0.2s' }}>
              <div className="w-20 h-20 bg-gradient-to-br from-success-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <BookOpen className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-success-600 group-hover:to-emerald-600 group-hover:bg-clip-text transition-all duration-300">
                Premium Content
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">Comprehensive curriculum designed for career advancement and skill mastery</p>
              <div className="flex items-center text-success-600 font-semibold">
                <CheckCircle className="h-5 w-5 mr-2" />
                1000+ Courses
              </div>
            </div>
            
            <div className="feature-card group animate-slideInLeft" style={{ animationDelay: '0.3s' }}>
              <div className="w-20 h-20 bg-gradient-to-br from-warning-400 to-amber-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <TrendingUp className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-warning-600 group-hover:to-amber-600 group-hover:bg-clip-text transition-all duration-300">
                Progress Tracking
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">Monitor your learning journey with detailed analytics and insights</p>
              <div className="flex items-center text-warning-600 font-semibold">
                <CheckCircle className="h-5 w-5 mr-2" />
                Real-time Analytics
              </div>
            </div>
            
            <div className="feature-card group animate-slideInLeft" style={{ animationDelay: '0.4s' }}>
              <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-accent-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                Certifications
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">Earn recognized certificates upon completion to boost your career</p>
              <div className="flex items-center text-accent-600 font-semibold">
                <CheckCircle className="h-5 w-5 mr-2" />
                Industry Recognized
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section id="featured-courses" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-gradient-to-r from-primary-100 to-accent-100 rounded-full px-6 py-3 mb-6 border border-primary-200/60">
              <BookOpen className="h-6 w-6 mr-2 text-primary-600" />
              <span className="text-2xl font-bold gradient-text">Featured Courses</span>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover our most popular courses and start your learning journey today
            </p>
          </div>
          
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="text-center">
                <div className="inline-flex items-center px-6 py-3 bg-white rounded-2xl shadow-large">
                  <Loader2 className="h-8 w-8 mr-3 animate-spin text-primary-600" />
                  <span className="text-lg font-semibold text-gray-700">Loading amazing courses...</span>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredCourses.map((course, index) => (
                  <div 
                    key={course._id}
                    className="animate-fadeInUp"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CourseCard
                      course={course}
                      enrolled={false}
                    />
                  </div>
                ))}
              </div>
              
              {featuredCourses.length > 0 && (
                <div className="text-center mt-16">
                  <Link
                    to="/courses"
                    className="group relative bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:from-primary-700 hover:to-accent-700 px-8 py-4 text-lg font-bold rounded-2xl shadow-large hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <span className="flex items-center">
                      <ArrowRight className="h-5 w-5 mr-2" />
                      Explore All Courses
                    </span>
                    <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10,000+</div>
              <div className="text-primary-200">Active Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-primary-200">Expert Instructors</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1,000+</div>
              <div className="text-primary-200">Courses Available</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-primary-200">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">What Our Students Say</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real stories from real learners who transformed their careers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center mr-4">
                  <span className="text-lg font-semibold text-primary-600">JD</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">John Doe</h4>
                  <p className="text-sm text-gray-600">Web Developer</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700">
                "The LMS platform completely transformed my career. The courses are well-structured and the instructors are amazing!"
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center mr-4">
                  <span className="text-lg font-semibold text-primary-600">SM</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Sarah Miller</h4>
                  <p className="text-sm text-gray-600">Data Scientist</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700">
                "I love the flexibility of learning at my own pace. The progress tracking keeps me motivated throughout my journey."
              </p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center mr-4">
                  <span className="text-lg font-semibold text-primary-600">RJ</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Robert Johnson</h4>
                  <p className="text-sm text-gray-600">UI/UX Designer</p>
                </div>
              </div>
              <div className="flex mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700">
                "The quality of content and the practical projects helped me land my dream job. Highly recommend!"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Learning Journey?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of students who are already advancing their careers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/courses"
              className="btn bg-white text-primary-700 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
            >
              Browse Courses
            </Link>
            <Link
              to="/register"
              className="btn border-2 border-white text-white hover:bg-white hover:text-primary-700 px-8 py-3 text-lg font-semibold"
            >
              Sign Up Free
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
