const express = require('express');
const router = express.Router();
const {
    getUsers,
    getUser,
    updateUserRole,
    toggleUserStatus,
    deleteUser,
    getAuthorities
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

router.get('/authorities', protect, authorize('admin'), getAuthorities);
router.get('/', protect, authorize('admin'), getUsers);
router.get('/:id', protect, authorize('admin'), getUser);
router.put('/:id/role', protect, authorize('admin'), updateUserRole);
router.put('/:id/status', protect, authorize('admin'), toggleUserStatus);
router.delete('/:id', protect, authorize('admin'), deleteUser);

module.exports = router;
