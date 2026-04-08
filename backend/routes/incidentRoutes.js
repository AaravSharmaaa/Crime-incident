const express = require('express');
const router = express.Router();
const {
    createIncident,
    getIncidents,
    getIncident,
    updateStatus,
    assignIncident,
    addRemark,
    deleteIncident,
    getStats
} = require('../controllers/incidentController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public stats route should be before :id route
router.get('/stats', protect, authorize('admin'), getStats);

router
    .route('/')
    .get(protect, getIncidents)
    .post(protect, authorize('student'), upload.array('evidence', 5), createIncident);

router
    .route('/:id')
    .get(protect, getIncident)
    .delete(protect, authorize('admin'), deleteIncident);

router.put('/:id/status', protect, authorize('authority', 'admin'), updateStatus);
router.put('/:id/assign', protect, authorize('admin'), assignIncident);
router.post('/:id/remarks', protect, authorize('authority', 'admin'), addRemark);

module.exports = router;
