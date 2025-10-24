const express = require('express');
const router = express.Router();
const {
  getAllDonors,
  approveDonor,
  deleteDonor,
  getAllRequests,
  deleteRequest,
  getStats
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/admin');

router.use(protect, adminOnly);

router.get('/donors', getAllDonors);
router.put('/donors/:userId/approve', approveDonor);
router.delete('/donors/:userId', deleteDonor);
router.get('/requests', getAllRequests);
router.delete('/requests/:id', deleteRequest);
router.get('/stats', getStats);

module.exports = router;