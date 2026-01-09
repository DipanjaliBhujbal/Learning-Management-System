const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  enrollInCourse,
  getMyEnrollments,
  getEnrollmentById,
  updateProgress,
  setCurrentLesson,
  unenrollFromCourse,
  getCourseEnrollments,
  getEnrollmentStats
} = require('../controllers/enrollmentController');

const auth = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');

router.post('/course/:courseId', auth, authorize('student'), enrollInCourse);

router.get('/my-courses', auth, authorize('student'), getMyEnrollments);

router.get('/stats', auth, authorize('admin', 'instructor'), getEnrollmentStats);

router.get('/course/:courseId', auth, authorize('admin', 'instructor'), getCourseEnrollments);

router.get('/:id', auth, getEnrollmentById);

router.put('/:id/progress', auth, authorize('student'), [
  body('lessonId').notEmpty().withMessage('Lesson ID is required'),
  body('completed').isBoolean().withMessage('Completed status must be boolean')
], updateProgress);

router.put('/:id/current-lesson', auth, authorize('student'), [
  body('lessonId').notEmpty().withMessage('Lesson ID is required')
], setCurrentLesson);

router.delete('/:id', auth, authorize('student'), unenrollFromCourse);

module.exports = router;
