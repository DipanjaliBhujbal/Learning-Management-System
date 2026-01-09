import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Simple in-memory cache for API responses
const cache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const getCacheKey = (url, params) => `${url}?${JSON.stringify(params || {})}`;

const isCacheValid = (timestamp) => Date.now() - timestamp < CACHE_DURATION;

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for caching
api.interceptors.request.use(
  (config) => {
    // Check cache for GET requests
    if (config.method === 'get') {
      const cacheKey = getCacheKey(config.url, config.params);
      const cached = cache.get(cacheKey);
      
      if (cached && isCacheValid(cached.timestamp)) {
        // Return cached data as a resolved promise
        return Promise.reject({ 
          __cached: true, 
          data: cached.data,
          config 
        });
      }
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors and caching
api.interceptors.response.use(
  (response) => {
    // Cache GET requests
    if (response.config.method === 'get') {
      const cacheKey = getCacheKey(response.config.url, response.config.params);
      cache.set(cacheKey, {
        data: response.data,
        timestamp: Date.now()
      });
    }
    
    return response;
  },
  (error) => {
    // Handle cached responses
    if (error.__cached) {
      return Promise.resolve({ 
        data: error.data, 
        status: 200, 
        config: error.config 
      });
    }
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (userData) => api.put('/auth/profile', userData),
};

// Users API
export const usersAPI = {
  getAllUsers: () => api.get('/users'),
  getUserById: (id) => api.get(`/users/${id}`),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
  updateUserRole: (id, role) => api.patch(`/users/${id}/role`, { role }),
  toggleUserStatus: (id) => api.patch(`/users/${id}/toggle-status`),
};

// Courses API
export const coursesAPI = {
  getAllCourses: (params = {}) => api.get('/courses', { params }),
  getCourseById: (id) => api.get(`/courses/${id}`),
  createCourse: (courseData) => api.post('/courses', courseData),
  updateCourse: (id, courseData) => api.put(`/courses/${id}`, courseData),
  deleteCourse: (id) => api.delete(`/courses/${id}`),
  publishCourse: (id) => api.patch(`/courses/${id}/publish`),
  unpublishCourse: (id) => api.patch(`/courses/${id}/unpublish`),
  getInstructorCourses: () => api.get('/courses/instructor/my-courses'),
  getEnrolledCourses: () => api.get('/courses/enrolled'),
};

// Lessons API
export const lessonsAPI = {
  getLessonsByCourse: (courseId) => api.get(`/lessons/course/${courseId}`),
  getLessonById: (id) => api.get(`/lessons/${id}`),
  createLesson: (lessonData) => api.post('/lessons', lessonData),
  updateLesson: (id, lessonData) => api.put(`/lessons/${id}`, lessonData),
  deleteLesson: (id) => api.delete(`/lessons/${id}`),
  updateLessonProgress: (enrollmentId, lessonId) => api.patch(`/enrollments/${enrollmentId}/progress`, { lessonId }),
};

// Enrollments API
export const enrollmentsAPI = {
  enrollInCourse: (courseId) => api.post(`/enrollments/course/${courseId}`),
  getMyEnrollments: () => api.get('/enrollments/my-courses'),
  getEnrollmentById: (id) => api.get(`/enrollments/${id}`),
  updateProgress: (enrollmentId, progressData) => api.patch(`/enrollments/${enrollmentId}/progress`, progressData),
  getCourseEnrollments: (courseId) => api.get(`/enrollments/course/${courseId}`),
};

export default api;

// Cache utilities
export const clearCache = () => cache.clear();
export const clearCachePattern = (pattern) => {
  for (const key of cache.keys()) {
    if (key.includes(pattern)) {
      cache.delete(key);
    }
  }
};
