const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  createLesson,
  getLessonsByCourse,
  getAllLessons,
  getLessonById,
  updateLesson,
  deleteLesson,
  reorderLessons,
  toggleLessonStatus
} = require('../controllers/lessonController');

const auth = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');

router.get('/', getAllLessons);

router.get('/course/:courseId', getLessonsByCourse);

router.get('/:id', auth, getLessonById);

router.post('/', auth, authorize('instructor', 'admin'), [
  body('courseId').notEmpty().withMessage('Course ID is required'),
  body('title').trim().notEmpty().withMessage('Lesson title is required'),
  body('contentType').isIn(['video', 'pdf', 'text', 'assignment']).withMessage('Invalid content type'),
  body('resourceURL').isURL().withMessage('Resource URL must be a valid URL'),
  body('duration').isNumeric().withMessage('Duration must be a number')
], createLesson);

router.put('/:id', auth, authorize('instructor', 'admin'), [
  body('title').optional().trim().notEmpty().withMessage('Lesson title cannot be empty'),
  body('contentType').optional().isIn(['video', 'pdf', 'text', 'assignment']).withMessage('Invalid content type'),
  body('resourceURL').optional().isURL().withMessage('Resource URL must be a valid URL'),
  body('duration').optional().isNumeric().withMessage('Duration must be a number')
], updateLesson);

router.delete('/:id', auth, authorize('instructor', 'admin'), deleteLesson);

router.put('/:id/status', auth, authorize('instructor', 'admin'), toggleLessonStatus);

router.put('/reorder', auth, authorize('instructor', 'admin'), [
  body('courseId').notEmpty().withMessage('Course ID is required'),
  body('lessons').isArray().withMessage('Lessons array is required'),
  body('lessons.*.lessonId').notEmpty().withMessage('Lesson ID is required'),
  body('lessons.*.order').isNumeric().withMessage('Order must be a number')
], reorderLessons);

module.exports = router;
