import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { coursesAPI } from '../services/api';
import CourseCard from '../components/CourseCard';
import { SkeletonCourseGrid } from '../components/SkeletonLoader';
import { mockCourses } from '../utils/mockCourses';
import { 
  Search, 
  Filter, 
  SlidersHorizontal,
  Grid,
  List,
  ChevronDown,
  DollarSign,
  Clock,
  Star,
  Users,
  BookOpen
} from 'lucide-react';
import toast from 'react-hot-toast';

const CoursesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [filtersOpen, setFiltersOpen] = useState(false);
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedLevel, setSelectedLevel] = useState(searchParams.get('level') || 'all');
  const [selectedPrice, setSelectedPrice] = useState(searchParams.get('price') || 'all');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'recent');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'programming', label: 'Programming' },
    { value: 'design', label: 'Design' },
    { value: 'business', label: 'Business' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'photography', label: 'Photography' },
    { value: 'music', label: 'Music' }
  ];

  const levels = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: 'free', label: 'Free' },
    { value: 'paid', label: 'Paid' },
    { value: '0-50', label: '$0 - $50' },
    { value: '50-100', label: '$50 - $100' },
    { value: '100+', label: '$100+' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Recently Added' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'duration-short', label: 'Duration: Short to Long' },
    { value: 'duration-long', label: 'Duration: Long to Short' }
  ];

  useEffect(() => {
    fetchCourses();
  }, [searchTerm, selectedCategory, selectedLevel, selectedPrice, sortBy, currentPage]);

  useEffect(() => {
    // Update URL params
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    if (selectedLevel !== 'all') params.set('level', selectedLevel);
    if (selectedPrice !== 'all') params.set('price', selectedPrice);
    if (sortBy !== 'recent') params.set('sort', sortBy);
    if (currentPage > 1) params.set('page', currentPage);
    
    setSearchParams(params);
  }, [searchTerm, selectedCategory, selectedLevel, selectedPrice, sortBy, currentPage, setSearchParams]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      
      const params = {
        page: currentPage,
        limit: 12,
        published: true
      };
      
      if (searchTerm) params.search = searchTerm;
      if (selectedCategory !== 'all') params.category = selectedCategory;
      if (selectedLevel !== 'all') params.level = selectedLevel;
      if (selectedPrice !== 'all') {
        if (selectedPrice === 'free') params.free = true;
        else if (selectedPrice === 'paid') params.paid = true;
        else if (selectedPrice.includes('-')) {
          const [min, max] = selectedPrice.split('-').map(p => p === '+' ? Infinity : parseInt(p));
          params.minPrice = min;
          params.maxPrice = max;
        }
      }
      
      // Apply sorting
      switch (sortBy) {
        case 'popular':
          params.sort = 'enrolledStudents';
          params.order = 'desc';
          break;
        case 'rating':
          params.sort = 'rating';
          params.order = 'desc';
          break;
        case 'price-low':
          params.sort = 'price';
          params.order = 'asc';
          break;
        case 'price-high':
          params.sort = 'price';
          params.order = 'desc';
          break;
        case 'duration-short':
          params.sort = 'duration';
          params.order = 'asc';
          break;
        case 'duration-long':
          params.sort = 'duration';
          params.order = 'desc';
          break;
        default:
          params.sort = 'createdAt';
          params.order = 'desc';
      }
      
      const response = await coursesAPI.getAllCourses(params);
      const apiCourses = response.data.data || [];
      
      // If API has very few courses, supplement with mock data
      if (apiCourses.length < 3) {
        let filteredMockCourses = mockCourses.filter(course => course.isPublished);
        
        // Apply filters to mock courses
        if (selectedCategory !== 'all') {
          filteredMockCourses = filteredMockCourses.filter(course => course.category === selectedCategory);
        }
        if (selectedLevel !== 'all') {
          filteredMockCourses = filteredMockCourses.filter(course => course.level === selectedLevel);
        }
        if (searchTerm) {
          filteredMockCourses = filteredMockCourses.filter(course => 
            course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            course.description.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }
        
        // Combine API courses with mock courses
        const allCourses = [...apiCourses, ...filteredMockCourses];
        setCourses(allCourses.slice(0, 12));
        setTotalPages(Math.ceil(allCourses.length / 12));
      } else {
        setCourses(apiCourses);
        setTotalPages(response.data.pagination?.pages || 1);
      }
    } catch (error) {
      toast.error('Failed to load courses');
      console.error('Error fetching courses:', error);
      // Fallback to mock data on error
      const filteredMockCourses = mockCourses.filter(course => course.isPublished);
      setCourses(filteredMockCourses.slice(0, 12));
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchCourses();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedLevel('all');
    setSelectedPrice('all');
    setSortBy('recent');
    setCurrentPage(1);
  };

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (searchTerm) count++;
    if (selectedCategory !== 'all') count++;
    if (selectedLevel !== 'all') count++;
    if (selectedPrice !== 'all') count++;
    if (sortBy !== 'recent') count++;
    return count;
  }, [searchTerm, selectedCategory, selectedLevel, selectedPrice, sortBy]);

  const renderCourseCard = (course) => (
    <CourseCard
      key={course._id}
      course={course}
      enrolled={false}
    />
  );

  const renderCourseListItem = (course) => (
    <div key={course._id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow p-6">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-48 h-32 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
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
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">{course.title}</h3>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{course.description}</p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-gray-900">
                {course.price === 0 ? 'Free' : `$${course.price}`}
              </div>
              <div className="text-sm text-gray-600">
                {course.duration}h • {course.level}
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {course.enrolledStudents?.length || 0} students
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                {course.rating || 0}
              </div>
              <div className="flex items-center">
                <BookOpen className="h-4 w-4 mr-1" />
                {course.lessons?.length || 0} lessons
              </div>
            </div>
            
            <CourseCard
              course={course}
              enrolled={false}
              compact={true}
            />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">All Courses</h1>
              <p className="text-gray-600 mt-1">
                Discover {courses.length} courses to advance your skills
              </p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : ''}`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : ''}`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Search */}
              <form onSubmit={handleSearch} className="mb-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </form>

              {/* Category Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Level Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Level
                </label>
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                >
                  {levels.map(level => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price
                </label>
                <select
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                >
                  {priceRanges.map(range => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sort by
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Courses Grid/List */}
          <div className="flex-1">
            {loading ? (
              <SkeletonCourseGrid />
            ) : courses.length > 0 ? (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map(renderCourseCard)}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {courses.map(renderCourseListItem)}
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>
                      
                      {[...Array(totalPages)].map((_, index) => {
                        const page = index + 1;
                        const isCurrentPage = page === currentPage;
                        const isNearCurrentPage = Math.abs(page - currentPage) <= 2;
                        
                        if (!isNearCurrentPage && page !== 1 && page !== totalPages) {
                          return null;
                        }
                        
                        if (!isNearCurrentPage && page === 1) {
                          return (
                            <React.Fragment key={page}>
                              <button
                                onClick={() => setCurrentPage(page)}
                                className={`px-3 py-2 border rounded-md ${
                                  isCurrentPage
                                    ? 'bg-primary-600 text-white border-primary-600'
                                    : 'border-gray-300 hover:bg-gray-50'
                                }`}
                              >
                                {page}
                              </button>
                              <span className="px-2">...</span>
                            </React.Fragment>
                          );
                        }
                        
                        if (!isNearCurrentPage && page === totalPages) {
                          return (
                            <React.Fragment key={page}>
                              <span className="px-2">...</span>
                              <button
                                onClick={() => setCurrentPage(page)}
                                className={`px-3 py-2 border rounded-md ${
                                  isCurrentPage
                                    ? 'bg-primary-600 text-white border-primary-600'
                                    : 'border-gray-300 hover:bg-gray-50'
                                }`}
                              >
                                {page}
                              </button>
                            </React.Fragment>
                          );
                        }
                        
                        return (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-2 border rounded-md ${
                              isCurrentPage
                                ? 'bg-primary-600 text-white border-primary-600'
                                : 'border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {page}
                          </button>
                        );
                      })}
                      
                      <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No courses found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Try adjusting your search or filter criteria.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-4 btn btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesPage;
