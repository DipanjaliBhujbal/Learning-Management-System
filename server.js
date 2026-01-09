require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Basic middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Static file serving
app.use('/static', express.static(path.join(__dirname, 'frontend/build/static')));
app.use(express.static(path.join(__dirname, 'frontend/build')));

// Image serving with cache control
app.use('/images', express.static(path.join(__dirname, 'assets/images'), {
  maxAge: '0',
  etag: false,
  lastModified: false
}));

// API routes
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Mock courses API for testing
app.get('/api/courses', (req, res) => {
  const mockCourses = [
    {
      _id: '1',
      title: 'Advanced JavaScript Patterns',
      description: 'Learn advanced JavaScript patterns and best practices',
      instructor: 'John Doe',
      price: 99.99,
      thumbnail: '/images/realistic-javascript.jpg',
      isPublished: true,
      rating: 4.5,
      students: 1250
    },
    {
      _id: '2', 
      title: 'React Development',
      description: 'Master React from basics to advanced concepts',
      instructor: 'Jane Smith',
      price: 89.99,
      thumbnail: '/images/realistic-react.jpg',
      isPublished: true,
      rating: 4.8,
      students: 2100
    },
    {
      _id: '3',
      title: 'UI/UX Design Fundamentals',
      description: 'Learn the principles of user interface and user experience design',
      instructor: 'Sarah Johnson',
      price: 79.99,
      thumbnail: '/images/realistic-uiux.jpg',
      isPublished: true,
      rating: 4.6,
      students: 1850
    },
    {
      _id: '4',
      title: 'Digital Marketing Mastery',
      description: 'Master digital marketing strategies and campaigns',
      instructor: 'Mike Wilson',
      price: 69.99,
      thumbnail: '/images/realistic-marketing.jpg',
      isPublished: true,
      rating: 4.4,
      students: 1650
    },
    {
      _id: '5',
      title: 'Business Strategy & Leadership',
      description: 'Develop essential business leadership skills',
      instructor: 'Emily Davis',
      price: 119.99,
      thumbnail: '/images/realistic-business.jpg',
      isPublished: true,
      rating: 4.7,
      students: 2300
    },
    {
      _id: '6',
      title: 'Data Science with Python',
      description: 'Learn data science using Python programming',
      instructor: 'Dr. Robert Chen',
      price: 129.99,
      thumbnail: '/images/realistic-datascience.jpg',
      isPublished: true,
      rating: 4.9,
      students: 2800
    }
  ];
  
  res.status(200).json({
    success: true,
    data: mockCourses,
    pagination: {
      page: 1,
      limit: 10,
      total: mockCourses.length,
      pages: 1
    }
  });
});

// Catch-all for React Router
app.use((req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/images') || req.path.startsWith('/static')) {
    return next();
  }
  res.sendFile(path.join(__dirname, 'frontend/build', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Simple server running on port ${PORT}`);
});
