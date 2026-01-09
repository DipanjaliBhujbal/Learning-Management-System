const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  publishCourse,
  getMyCourses,
  getCourseStats
} = require('../controllers/courseController');

const auth = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');

router.get('/', getAllCourses);

router.get('/stats', authorize('admin'), getCourseStats);

router.get('/my-courses', auth, authorize('instructor', 'admin'), getMyCourses);

router.get('/:id', getCourseById);

router.post('/', auth, authorize('instructor', 'admin'), [
  body('title').trim().notEmpty().withMessage('Course title is required'),
  body('description').trim().notEmpty().withMessage('Course description is required'),
  body('category').isIn(['programming', 'design', 'business', 'marketing', 'data-science', 'other']).withMessage('Invalid category'),
  body('price').isNumeric().withMessage('Price must be a number'),
  body('duration').isNumeric().withMessage('Duration must be a number')
], createCourse);

router.put('/:id', auth, authorize('instructor', 'admin'), [
  body('title').optional().trim().notEmpty().withMessage('Course title cannot be empty'),
  body('description').optional().trim().notEmpty().withMessage('Course description cannot be empty'),
  body('category').optional().isIn(['programming', 'design', 'business', 'marketing', 'data-science', 'other']).withMessage('Invalid category'),
  body('price').optional().isNumeric().withMessage('Price must be a number'),
  body('duration').optional().isNumeric().withMessage('Duration must be a number')
], updateCourse);

router.delete('/:id', auth, authorize('instructor', 'admin'), deleteCourse);

router.put('/:id/publish', auth, authorize('instructor', 'admin'), publishCourse);

module.exports = router;
