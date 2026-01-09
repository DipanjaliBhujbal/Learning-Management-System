const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Course = require('../models/Course');
const Lesson = require('../models/Lesson');
const Enrollment = require('../models/Enrollment');

const seedData = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    await User.deleteMany({});
    await Course.deleteMany({});
    await Lesson.deleteMany({});
    await Enrollment.deleteMany({});

    console.log('🗑️  Cleared existing data');

    const adminPassword = await bcrypt.hash('admin123', 10);
    const instructorPassword = await bcrypt.hash('instructor123', 10);
    const studentPassword = await bcrypt.hash('student123', 10);

    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@lms.com',
      password: adminPassword,
      role: 'admin'
    });

    const instructor1 = await User.create({
      name: 'John Smith',
      email: 'john@lms.com',
      password: instructorPassword,
      role: 'instructor'
    });

    const instructor2 = await User.create({
      name: 'Sarah Johnson',
      email: 'sarah@lms.com',
      password: instructorPassword,
      role: 'instructor'
    });

    const student1 = await User.create({
      name: 'Alice Wilson',
      email: 'alice@lms.com',
      password: studentPassword,
      role: 'student'
    });

    const student2 = await User.create({
      name: 'Bob Brown',
      email: 'bob@lms.com',
      password: studentPassword,
      role: 'student'
    });

    const student3 = await User.create({
      name: 'Carol Davis',
      email: 'carol@lms.com',
      password: studentPassword,
      role: 'student'
    });

    console.log('👥 Created users');

    const course1 = await Course.create({
      title: 'Node.js Backend Development',
      description: 'Learn to build scalable backend applications with Node.js, Express, and MongoDB. This comprehensive course covers everything from basics to advanced concepts.',
      instructorId: instructor1._id,
      category: 'programming',
      price: 99.99,
      duration: 40,
      level: 'intermediate',
      isPublished: true,
      thumbnail: 'https://example.com/nodejs-course.jpg'
    });

    const course2 = await Course.create({
      title: 'React Frontend Mastery',
      description: 'Master React.js from fundamentals to advanced patterns. Build modern, responsive web applications with hooks, context, and modern tooling.',
      instructorId: instructor2._id,
      category: 'programming',
      price: 89.99,
      duration: 35,
      level: 'intermediate',
      isPublished: true,
      thumbnail: 'https://example.com/react-course.jpg'
    });

    const course3 = await Course.create({
      title: 'UI/UX Design Fundamentals',
      description: 'Learn the principles of user interface and user experience design. Create beautiful, functional designs that users love.',
      instructorId: instructor2._id,
      category: 'design',
      price: 79.99,
      duration: 25,
      level: 'beginner',
      isPublished: true,
      thumbnail: 'https://example.com/design-course.jpg'
    });

    const course4 = await Course.create({
      title: 'Advanced JavaScript Patterns',
      description: 'Deep dive into advanced JavaScript patterns, asynchronous programming, and modern ES6+ features.',
      instructorId: instructor1._id,
      category: 'programming',
      price: 119.99,
      duration: 30,
      level: 'advanced',
      isPublished: false,
      thumbnail: 'https://example.com/js-advanced.jpg'
    });

    console.log('📚 Created courses');

    const lessons1 = [
      {
        courseId: course1._id,
        title: 'Introduction to Node.js',
        contentType: 'video',
        resourceURL: 'https://example.com/nodejs-intro.mp4',
        duration: 45,
        order: 1,
        description: 'Introduction to Node.js runtime and event loop'
      },
      {
        courseId: course1._id,
        title: 'Setting Up Development Environment',
        contentType: 'video',
        resourceURL: 'https://example.com/nodejs-setup.mp4',
        duration: 30,
        order: 2,
        description: 'Install Node.js and set up your development environment'
      },
      {
        courseId: course1._id,
        title: 'Express.js Basics',
        contentType: 'video',
        resourceURL: 'https://example.com/express-basics.mp4',
        duration: 60,
        order: 3,
        description: 'Learn the fundamentals of Express.js framework'
      },
      {
        courseId: course1._id,
        title: 'RESTful API Design',
        contentType: 'video',
        resourceURL: 'https://example.com/rest-api.mp4',
        duration: 55,
        order: 4,
        description: 'Design and implement RESTful APIs'
      },
      {
        courseId: course1._id,
        title: 'Database Integration',
        contentType: 'video',
        resourceURL: 'https://example.com/database.mp4',
        duration: 70,
        order: 5,
        description: 'Integrate MongoDB with Node.js applications'
      }
    ];

    const lessons2 = [
      {
        courseId: course2._id,
        title: 'React Fundamentals',
        contentType: 'video',
        resourceURL: 'https://example.com/react-fundamentals.mp4',
        duration: 50,
        order: 1,
        description: 'Learn React components and JSX'
      },
      {
        courseId: course2._id,
        title: 'State Management with Hooks',
        contentType: 'video',
        resourceURL: 'https://example.com/react-hooks.mp4',
        duration: 65,
        order: 2,
        description: 'Master useState and useEffect hooks'
      },
      {
        courseId: course2._id,
        title: 'Context API',
        contentType: 'video',
        resourceURL: 'https://example.com/react-context.mp4',
        duration: 45,
        order: 3,
        description: 'Global state management with Context API'
      }
    ];

    const createdLessons1 = await Lesson.insertMany(lessons1);
    const createdLessons2 = await Lesson.insertMany(lessons2);

    console.log('📖 Created lessons');

    await Enrollment.create({
      userId: student1._id,
      courseId: course1._id,
      progress: 60,
      completedLessons: [createdLessons1[0]._id, createdLessons1[1]._id, createdLessons1[2]._id],
      currentLesson: createdLessons1[3]._id
    });

    await Enrollment.create({
      userId: student1._id,
      courseId: course2._id,
      progress: 33,
      completedLessons: [createdLessons2[0]._id],
      currentLesson: createdLessons2[1]._id
    });

    await Enrollment.create({
      userId: student2._id,
      courseId: course1._id,
      progress: 20,
      completedLessons: [createdLessons1[0]._id],
      currentLesson: createdLessons1[1]._id
    });

    await Enrollment.create({
      userId: student2._id,
      courseId: course3._id,
      progress: 0,
      currentLesson: null
    });

    await Enrollment.create({
      userId: student3._id,
      courseId: course2._id,
      progress: 100,
      completedLessons: createdLessons2.map(l => l._id),
      status: 'completed',
      completedAt: new Date()
    });

    console.log('🎓 Created enrollments');

    course1.enrolledStudents = [student1._id, student2._id];
    course2.enrolledStudents = [student1._id, student3._id];
    course3.enrolledStudents = [student2._id];

    await course1.save();
    await course2.save();
    await course3.save();

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📋 Test Accounts:');
    console.log('Admin: admin@lms.com / admin123');
    console.log('Instructor 1: john@lms.com / instructor123');
    console.log('Instructor 2: sarah@lms.com / instructor123');
    console.log('Student 1: alice@lms.com / student123');
    console.log('Student 2: bob@lms.com / student123');
    console.log('Student 3: carol@lms.com / student123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

module.exports = seedData;
