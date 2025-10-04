const express = require('express');
const { initiateScan, getScanStatus, getServiceStatus } = require('../controllers/scanController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

router.post('/initiate', initiateScan);
router.get('/status/:scanId', getScanStatus);
router.get('/service-status', getServiceStatus);

module.exports = router;