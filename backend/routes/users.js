const express = require('express');
const { body } = require('express-validator');
const router = express.Router();

const {
  getAllUsers,
  getUserById,
  updateUserRole,
  toggleUserStatus,
  deleteUser,
  getUserStats
} = require('../controllers/userController');

const auth = require('../middleware/auth');
const { authorize } = require('../middleware/rbac');

router.use(auth);

router.get('/', authorize('admin'), getAllUsers);

router.get('/stats', authorize('admin'), getUserStats);

router.get('/:id', authorize('admin'), getUserById);

router.put('/:id/role', authorize('admin'), [
  body('role').isIn(['admin', 'instructor', 'student']).withMessage('Invalid role')
], updateUserRole);

router.put('/:id/status', authorize('admin'), toggleUserStatus);

router.delete('/:id', authorize('admin'), deleteUser);

module.exports = router;
