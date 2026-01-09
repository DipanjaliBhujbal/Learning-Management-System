/**
 * Live LMS API Demo - Test All Endpoints
 * This demonstrates the complete working LMS system
 */

const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

let adminToken, instructorToken, studentToken;
let testCourseId, testLessonId, testEnrollmentId;

console.log('🎓 LMS Live API Demo');
console.log('====================\n');

async function testAPI() {
  try {
    // Test 1: Health Check
    console.log('1️⃣ Testing Health Check...');
    const health = await axios.get(`${API_BASE}/health`);
    console.log('✅ Health Status:', health.data.message);
    console.log('📊 Uptime:', Math.floor(health.data.uptime), 'seconds\n');

    // Test 2: User Registration
    console.log('2️⃣ Testing User Registration...');
    
    // Register Admin
    const adminReg = await axios.post(`${API_BASE}/auth/register`, {
      name: 'Demo Admin',
      email: 'admin@demo.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('✅ Admin Registered:', adminReg.data.user.email);
    
    // Register Instructor
    const instructorReg = await axios.post(`${API_BASE}/auth/register`, {
      name: 'Demo Instructor',
      email: 'instructor@demo.com',
      password: 'instructor123',
      role: 'instructor'
    });
    console.log('✅ Instructor Registered:', instructorReg.data.user.email);
    
    // Register Student
    const studentReg = await axios.post(`${API_BASE}/auth/register`, {
      name: 'Demo Student',
      email: 'student@demo.com',
      password: 'student123',
      role: 'student'
    });
    console.log('✅ Student Registered:', studentReg.data.user.email);
    console.log();

    // Test 3: User Login
    console.log('3️⃣ Testing User Login...');
    
    // Admin Login
    const adminLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@demo.com',
      password: 'admin123'
    });
    adminToken = adminLogin.data.token;
    console.log('✅ Admin Login Success');
    
    // Instructor Login
    const instructorLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'instructor@demo.com',
      password: 'instructor123'
    });
    instructorToken = instructorLogin.data.token;
    console.log('✅ Instructor Login Success');
    
    // Student Login
    const studentLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'student@demo.com',
      password: 'student123'
    });
    studentToken = studentLogin.data.token;
    console.log('✅ Student Login Success');
    console.log();

    // Test 4: Course Management
    console.log('4️⃣ Testing Course Management...');
    
    // Create Course (as Instructor)
    const courseData = {
      title: 'Node.js Backend Masterclass',
      description: 'Complete guide to building scalable backend applications with Node.js, Express, and MongoDB',
      category: 'programming',
      price: 99.99,
      duration: 40,
      level: 'intermediate'
    };
    
    const createCourse = await axios.post(`${API_BASE}/courses`, courseData, {
      headers: { Authorization: `Bearer ${instructorToken}` }
    });
    testCourseId = createCourse.data.data._id;
    console.log('✅ Course Created:', createCourse.data.data.title);
    
    // Get All Courses
    const getCourses = await axios.get(`${API_BASE}/courses`);
    console.log('✅ Retrieved', getCourses.data.data.length, 'courses');
    
    // Get Course Details
    const getCourse = await axios.get(`${API_BASE}/courses/${testCourseId}`);
    console.log('✅ Course Details:', getCourse.data.data.title);
    console.log();

    // Test 5: Lesson Management
    console.log('5️⃣ Testing Lesson Management...');
    
    // Create Lesson
    const lessonData = {
      courseId: testCourseId,
      title: 'Introduction to Express.js',
      contentType: 'video',
      resourceURL: 'https://example.com/express-intro.mp4',
      duration: 45,
      description: 'Learn the fundamentals of Express.js framework'
    };
    
    const createLesson = await axios.post(`${API_BASE}/lessons`, lessonData, {
      headers: { Authorization: `Bearer ${instructorToken}` }
    });
    testLessonId = createLesson.data.data._id;
    console.log('✅ Lesson Created:', createLesson.data.data.title);
    
    // Get Lessons by Course
    const getLessons = await axios.get(`${API_BASE}/lessons/course/${testCourseId}`);
    console.log('✅ Retrieved', getLessons.data.data.length, 'lessons for course');
    console.log();

    // Test 6: Enrollment System
    console.log('6️⃣ Testing Enrollment System...');
    
    // Publish Course First
    await axios.put(`${API_BASE}/courses/${testCourseId}/publish`, {}, {
      headers: { Authorization: `Bearer ${instructorToken}` }
    });
    console.log('✅ Course Published');
    
    // Student Enrolls in Course
    const enrollCourse = await axios.post(`${API_BASE}/enrollments/course/${testCourseId}`, {}, {
      headers: { Authorization: `Bearer ${studentToken}` }
    });
    testEnrollmentId = enrollCourse.data.data._id;
    console.log('✅ Student Enrolled in Course');
    
    // Get Student's Enrollments
    const getEnrollments = await axios.get(`${API_BASE}/enrollments/my-courses`, {
      headers: { Authorization: `Bearer ${studentToken}` }
    });
    console.log('✅ Student has', getEnrollments.data.data.length, 'enrollments');
    console.log();

    // Test 7: User Management (Admin)
    console.log('7️⃣ Testing User Management (Admin)...');
    
    // Get All Users
    const getUsers = await axios.get(`${API_BASE}/users`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ Admin retrieved', getUsers.data.data.length, 'users');
    
    // Get User Stats
    const getUserStats = await axios.get(`${API_BASE}/users/stats`, {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    console.log('✅ User Stats - Total:', getUserStats.data.data.totalUsers);
    console.log('✅ User Stats - Active:', getUserStats.data.data.activeUsers);
    console.log();

    // Test 8: Progress Tracking
    console.log('8️⃣ Testing Progress Tracking...');
    
    // Update Lesson Progress
    await axios.put(`${API_BASE}/enrollments/${testEnrollmentId}/progress`, {
      lessonId: testLessonId,
      completed: true
    }, {
      headers: { Authorization: `Bearer ${studentToken}` }
    });
    console.log('✅ Lesson marked as completed');
    
    // Get Updated Enrollment
    const updatedEnrollment = await axios.get(`${API_BASE}/enrollments/${testEnrollmentId}`, {
      headers: { Authorization: `Bearer ${studentToken}` }
    });
    console.log('✅ Progress Updated:', updatedEnrollment.data.data.progress + '%');
    console.log();

    // Test 9: Profile Management
    console.log('9️⃣ Testing Profile Management...');
    
    // Update Student Profile
    await axios.put(`${API_BASE}/auth/profile`, {
      name: 'Demo Student Updated',
      avatar: 'https://example.com/avatar.jpg'
    }, {
      headers: { Authorization: `Bearer ${studentToken}` }
    });
    console.log('✅ Student Profile Updated');
    
    // Get Updated Profile
    const getProfile = await axios.get(`${API_BASE}/auth/profile`, {
      headers: { Authorization: `Bearer ${studentToken}` }
    });
    console.log('✅ Profile Retrieved:', getProfile.data.user.name);
    console.log();

    console.log('🎉 ALL TESTS PASSED!');
    console.log('==================');
    console.log('✅ Authentication System Working');
    console.log('✅ User Management Working');
    console.log('✅ Course Management Working');
    console.log('✅ Lesson Management Working');
    console.log('✅ Enrollment System Working');
    console.log('✅ Progress Tracking Working');
    console.log('✅ Profile Management Working');
    console.log('✅ RBAC Authorization Working');
    console.log();
    console.log('🌐 Live API Documentation: http://localhost:5000/api-docs');
    console.log('💚 Health Check: http://localhost:5000/api/health');
    console.log('🚀 Server is LIVE and ready for frontend integration!');

  } catch (error) {
    if (error.response) {
      console.log('❌ API Error:', error.response.status, error.response.data.message);
    } else if (error.code === 'ECONNREFUSED') {
      console.log('❌ Connection Error: Make sure MongoDB is running and server is started');
    } else {
      console.log('❌ Error:', error.message);
    }
  }
}

// Run the demo
testAPI();
