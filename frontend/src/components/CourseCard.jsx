import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  Users, 
  Star, 
  BookOpen, 
  DollarSign,
  Play,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { coursesAPI, enrollmentsAPI } from '../services/api';
import toast from 'react-hot-toast';

const CourseCard = ({ course, enrolled = false, progress = 0, onEnrollmentChange }) => {
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(enrolled);
  const [currentProgress, setCurrentProgress] = useState(progress);
  const formatPrice = (price) => {
    return price === 0 ? 'Free' : `$${price}`;
  };

  const formatDuration = (duration) => {
    return `${duration}h`;
  };

  const getLevelColor = (level) => {
    switch (level) {
      case 'beginner':
        return 'bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 border-green-200';
      case 'intermediate':
        return 'bg-gradient-to-r from-yellow-100 to-amber-100 text-yellow-800 border-yellow-200';
      case 'advanced':
        return 'bg-gradient-to-r from-red-100 to-rose-100 text-red-800 border-red-200';
      default:
        return 'bg-gradient-to-r from-gray-100 to-slate-100 text-gray-800 border-gray-200';
    }
  };

  const getLevelIcon = (level) => {
    switch (level) {
      case 'beginner':
        return '🌱';
      case 'intermediate':
        return '🚀';
      case 'advanced':
        return '⚡';
      default:
        return '📚';
    }
  };

  const handleEnrollment = async () => {
    try {
      setIsEnrolling(true);
      const response = await enrollmentsAPI.enrollInCourse(course._id);
      
      if (response.data.success) {
        setIsEnrolled(true);
        setCurrentProgress(0);
        toast.success('Successfully enrolled in course!');
        onEnrollmentChange?.(course._id, true);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to enroll in course');
    } finally {
      setIsEnrolling(false);
    }
  };

  return (
    <div className="group relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-soft hover:shadow-large border border-gray-200/60 overflow-hidden transition-all duration-500 hover:scale-105 hover:border-primary-200/60">
      {/* Course Thumbnail */}
      <div className="relative h-56 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <img
          src={
            course.thumbnail || 
            (course.title?.toLowerCase().includes('node.js') && '/images/nodejs-backend-course.jpg') ||
            (course.title?.toLowerCase().includes('react') && '/images/complete-react-development-course.jpg') ||
            (course.title?.toLowerCase().includes('ui/ux') && '/images/ui-ux-design-fundamentals.jpg') ||
            (course.title?.toLowerCase().includes('marketing') && '/images/digital-marketing-mastery.jpg') ||
            (course.title?.toLowerCase().includes('business') && '/images/business-strategy-leadership.jpg') ||
            (course.title?.toLowerCase().includes('data science') && '/images/data-science-python.jpg') ||
            (course.title?.toLowerCase().includes('javascript') && '/images/advanced-javascript-patterns.jpg') ||
            `/images/${course.category}-course.jpg` || 
            '/images/placeholder-course.jpg'
          }
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.target.src = '/images/placeholder-course.jpg';
          }}
        />
        
        {/* Status Badges */}
        {isEnrolled && (
          <div className="absolute top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-2 rounded-full text-xs font-bold flex items-center shadow-lg animate-fadeInUp">
            <CheckCircle className="h-4 w-4 mr-1" />
            Enrolled
          </div>
        )}
        {!enrolled && course.isPublished && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-2 rounded-full text-xs font-bold shadow-lg animate-fadeInUp">
            New
          </div>
        )}
        {!enrolled && !course.isPublished && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-gray-500 to-gray-600 text-white px-3 py-2 rounded-full text-xs font-bold shadow-lg">
            Draft
          </div>
        )}
      </div>

      {/* Course Content */}
      <div className="p-6">
        {/* Category and Level */}
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-primary-100 to-accent-100 text-primary-800 border border-primary-200">
            {course.category}
          </span>
          <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getLevelColor(course.level)}`}>
            <span className="mr-1">{getLevelIcon(course.level)}</span>
            {course.level}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-primary-600 group-hover:to-accent-600 group-hover:bg-clip-text transition-all duration-300">
          {course.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
          {course.description}
        </p>

        {/* Stats */}
        <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            <span>{formatDuration(course.duration || 0)}</span>
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            <span>{course.students || 0}</span>
          </div>
          <div className="flex items-center">
            <Star className="h-4 w-4 mr-1 text-yellow-500 fill-current" />
            <span>{course.rating || '0.0'}</span>
          </div>
        </div>

        {/* Instructor */}
        {course.instructor && typeof course.instructor === 'string' && (
          <div className="flex items-center mb-4 text-sm">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-xs mr-2">
              {course.instructor.charAt(0).toUpperCase()}
            </div>
            <span className="text-gray-600">by {course.instructor}</span>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center">
            <DollarSign className="h-5 w-5 mr-1 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">
              {formatPrice(course.price || 0)}
            </span>
          </div>
          
          {isEnrolled ? (
            <Link
              to={`/courses/${course._id}/learn`}
              className="btn btn-primary px-4 py-2 text-sm flex items-center"
            >
              {currentProgress > 0 ? (
                <>
                  <Play className="h-4 w-4 mr-1" />
                  Continue
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 mr-1" />
                  Start
                </>
              )}
            </Link>
          ) : (
            <button
              onClick={handleEnrollment}
              disabled={isEnrolling}
              className="btn btn-primary px-4 py-2 text-sm flex items-center disabled:opacity-50"
            >
              {isEnrolling ? (
                <>
                  <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                  Enrolling...
                </>
              ) : (
                'Enroll Now'
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
