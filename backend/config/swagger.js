const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Learning Management System API',
      version: '1.0.0',
      description: 'A comprehensive LMS backend API with authentication, course management, and enrollment features',
      contact: {
        name: 'API Support',
        email: 'support@lms.com'
      }
    },
    servers: [
      {
        url: process.env.NODE_ENV === 'production' 
          ? 'https://your-production-url.com' 
          : `http://localhost:${process.env.PORT || 5000}`,
        description: process.env.NODE_ENV === 'production' ? 'Production server' : 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'JWT authentication token'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '64f1a2b3c4d5e6f7g8h9i0j1' },
            name: { type: 'string', example: 'John Doe' },
            email: { type: 'string', example: 'john@example.com' },
            role: { 
              type: 'string', 
              enum: ['admin', 'instructor', 'student'],
              example: 'student'
            },
            isActive: { type: 'boolean', example: true },
            avatar: { type: 'string', example: 'https://example.com/avatar.jpg' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Course: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '64f1a2b3c4d5e6f7g8h9i0j2' },
            title: { type: 'string', example: 'Node.js Backend Development' },
            description: { type: 'string', example: 'Learn to build scalable backend applications with Node.js' },
            instructorId: { type: 'string', example: '64f1a2b3c4d5e6f7g8h9i0j1' },
            category: { 
              type: 'string', 
              enum: ['programming', 'design', 'business', 'marketing', 'data-science', 'other'],
              example: 'programming'
            },
            price: { type: 'number', example: 99.99 },
            thumbnail: { type: 'string', example: 'https://example.com/course-thumb.jpg' },
            isPublished: { type: 'boolean', example: true },
            duration: { type: 'number', example: 40 },
            level: { 
              type: 'string', 
              enum: ['beginner', 'intermediate', 'advanced'],
              example: 'intermediate'
            },
            rating: { type: 'number', example: 4.5 },
            reviewCount: { type: 'number', example: 127 },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Lesson: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '64f1a2b3c4d5e6f7g8h9i0j3' },
            courseId: { type: 'string', example: '64f1a2b3c4d5e6f7g8h9i0j2' },
            title: { type: 'string', example: 'Introduction to Express.js' },
            contentType: { 
              type: 'string', 
              enum: ['video', 'pdf', 'text', 'assignment'],
              example: 'video'
            },
            resourceURL: { type: 'string', example: 'https://example.com/video.mp4' },
            duration: { type: 'number', example: 45 },
            order: { type: 'number', example: 1 },
            isPublished: { type: 'boolean', example: true },
            description: { type: 'string', example: 'Learn the basics of Express.js framework' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Enrollment: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '64f1a2b3c4d5e6f7g8h9i0j4' },
            userId: { type: 'string', example: '64f1a2b3c4d5e6f7g8h9i0j1' },
            courseId: { type: 'string', example: '64f1a2b3c4d5e6f7g8h9i0j2' },
            enrolledAt: { type: 'string', format: 'date-time' },
            progress: { type: 'number', example: 65 },
            completedLessons: { 
              type: 'array', 
              items: { type: 'string' },
              example: ['64f1a2b3c4d5e6f7g8h9i0j3']
            },
            currentLesson: { type: 'string', example: '64f1a2b3c4d5e6f7g8h9i0j5' },
            status: { 
              type: 'string', 
              enum: ['active', 'completed', 'dropped'],
              example: 'active'
            },
            completedAt: { type: 'string', format: 'date-time' },
            createdAt: { type: 'string', format: 'date-time' },
            updatedAt: { type: 'string', format: 'date-time' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string', example: 'Error message description' }
          }
        },
        Success: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Operation completed successfully' },
            data: { type: 'object' }
          }
        },
        PaginatedResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: true },
            data: { type: 'array', items: { type: 'object' } },
            pagination: {
              type: 'object',
              properties: {
                page: { type: 'number', example: 1 },
                limit: { type: 'number', example: 10 },
                total: { type: 'number', example: 50 },
                pages: { type: 'number', example: 5 }
              }
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: []
      }
    ]
  },
  apis: ['./src/routes/*.js']
};

const specs = swaggerJsdoc(options);

const swaggerUiOptions = {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'LMS API Documentation'
};

module.exports = {
  specs,
  swaggerUi,
  swaggerUiOptions
};
