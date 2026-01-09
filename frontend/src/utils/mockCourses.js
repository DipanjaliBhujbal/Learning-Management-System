// Mock course data for demonstration purposes
export const mockCourses = [
  {
    _id: '1',
    title: 'Complete React Development Course',
    description: 'Learn React from scratch with modern hooks, context, and best practices',
    category: 'programming',
    level: 'beginner',
    price: 89.99,
    duration: 40,
    thumbnail: '/images/complete-react-development-course.jpg',
    instructor: {
      name: 'John Doe',
      avatar: 'https://via.placeholder.com/50x50/3B82F6/FFFFFF?text=JD'
    },
    enrolledStudents: [{}],
    rating: 4.8,
    isPublished: true,
    isFeatured: true,
    createdAt: new Date('2024-01-15').toISOString(),
    lessons: [
      {
        _id: '1-1',
        title: 'Introduction to React',
        description: 'Getting started with React',
        duration: 30,
        type: 'video',
        order: 1
      }
    ]
  },
  {
    _id: '2',
    title: 'UI/UX Design Fundamentals',
    description: 'Master the principles of user interface and user experience design',
    category: 'design',
    level: 'beginner',
    price: 79.99,
    duration: 35,
    thumbnail: '/images/ui-ux-design-fundamentals.jpg',
    instructor: {
      name: 'Jane Smith',
      avatar: 'https://via.placeholder.com/50x50/10B981/FFFFFF?text=JS'
    },
    enrolledStudents: [{}, {}],
    rating: 4.9,
    isPublished: true,
    isFeatured: true,
    createdAt: new Date('2024-01-20').toISOString()
  },
  {
    _id: '3',
    title: 'Digital Marketing Mastery',
    description: 'Complete guide to digital marketing strategies and campaigns',
    category: 'marketing',
    level: 'intermediate',
    price: 129.99,
    duration: 45,
    thumbnail: '/images/digital-marketing-mastery.jpg',
    instructor: {
      name: 'Mike Johnson',
      avatar: 'https://via.placeholder.com/50x50/F59E0B/FFFFFF?text=MJ'
    },
    enrolledStudents: [{}, {}, {}],
    rating: 4.7,
    isPublished: true,
    isFeatured: false,
    createdAt: new Date('2024-02-01').toISOString()
  },
  {
    _id: '4',
    title: 'Business Strategy & Leadership',
    description: 'Develop essential business leadership and strategic thinking skills',
    category: 'business',
    level: 'advanced',
    price: 199.99,
    duration: 50,
    thumbnail: '/images/business-strategy-leadership.jpg',
    instructor: {
      name: 'Sarah Williams',
      avatar: 'https://via.placeholder.com/50x50/8B5CF6/FFFFFF?text=SW'
    },
    enrolledStudents: [{}, {}, {}, {}],
    rating: 4.6,
    isPublished: true,
    isFeatured: true,
    createdAt: new Date('2024-02-10').toISOString()
  },
  {
    _id: '5',
    title: 'Data Science with Python',
    description: 'Learn data analysis, visualization, and machine learning with Python',
    category: 'data-science',
    level: 'intermediate',
    price: 149.99,
    duration: 60,
    thumbnail: '/images/data-science-python.jpg',
    instructor: {
      name: 'Dr. Alex Chen',
      avatar: 'https://via.placeholder.com/50x50/EF4444/FFFFFF?text=AC'
    },
    enrolledStudents: [{}, {}, {}, {}, {}],
    rating: 4.9,
    isPublished: true,
    isFeatured: true,
    createdAt: new Date('2024-02-15').toISOString()
  },
  {
    _id: '6',
    title: 'Photography Masterclass',
    description: 'Professional photography techniques from basics to advanced',
    category: 'photography',
    level: 'beginner',
    price: 69.99,
    duration: 25,
    thumbnail: '/images/photography-course.jpg',
    instructor: {
      name: 'Lisa Anderson',
      avatar: 'https://via.placeholder.com/50x50/EC4899/FFFFFF?text=LA'
    },
    enrolledStudents: [{}, {}],
    rating: 4.8,
    isPublished: true,
    isFeatured: false,
    createdAt: new Date('2024-02-20').toISOString()
  },
  {
    _id: '7',
    title: 'Music Production Essentials',
    description: 'Learn music production, mixing, and mastering techniques',
    category: 'music',
    level: 'intermediate',
    price: 99.99,
    duration: 40,
    thumbnail: '/images/music-course.jpg',
    instructor: {
      name: 'Tom Wilson',
      avatar: 'https://via.placeholder.com/50x50/6366F1/FFFFFF?text=TW'
    },
    enrolledStudents: [{}, {}, {}],
    rating: 4.5,
    isPublished: true,
    isFeatured: false,
    createdAt: new Date('2024-03-01').toISOString()
  },
  {
    _id: '8',
    title: 'Advanced JavaScript Patterns',
    description: 'Master advanced JavaScript concepts and design patterns',
    category: 'programming',
    level: 'advanced',
    price: 119.99,
    duration: 35,
    thumbnail: '/images/advanced-javascript-patterns.jpg',
    instructor: {
      name: 'Chris Martin',
      avatar: 'https://via.placeholder.com/50x50/059669/FFFFFF?text=CM'
    },
    enrolledStudents: [{}, {}, {}, {}],
    rating: 4.7,
    isPublished: true,
    isFeatured: true,
    createdAt: new Date('2024-03-05').toISOString()
  },
  {
    _id: '9',
    title: 'Graphic Design Bootcamp',
    description: 'Complete graphic design course with real-world projects',
    category: 'design',
    level: 'intermediate',
    price: 89.99,
    duration: 30,
    thumbnail: '/images/graphic-design-course.jpg',
    instructor: {
      name: 'Emily Brown',
      avatar: 'https://via.placeholder.com/50x50/84CC16/FFFFFF?text=EB'
    },
    enrolledStudents: [{}, {}],
    rating: 4.6,
    isPublished: true,
    isFeatured: false,
    createdAt: new Date('2024-03-10').toISOString()
  },
  {
    _id: '10',
    title: 'Machine Learning A-Z',
    description: 'Comprehensive machine learning course with hands-on projects',
    category: 'data-science',
    level: 'advanced',
    price: 199.99,
    duration: 70,
    thumbnail: '/images/machine-learning-course.jpg',
    instructor: {
      name: 'Dr. Robert Kim',
      avatar: 'https://via.placeholder.com/50x50/7C3AED/FFFFFF?text=RK'
    },
    enrolledStudents: [{}, {}, {}, {}, {}],
    rating: 4.8,
    isPublished: true,
    isFeatured: true,
    createdAt: new Date('2024-03-15').toISOString()
  }
];

export const getFeaturedCourses = () => mockCourses.filter(course => course.isFeatured);
export const getCoursesByCategory = (category) => {
  if (category === 'all') return mockCourses;
  return mockCourses.filter(course => course.category === category);
};
