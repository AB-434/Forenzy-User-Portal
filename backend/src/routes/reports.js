const express = require('express');
const { getReports, getDomainReport, deleteReport } = require('../controllers/reportsController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.use(authenticateToken);

router.get('/', getReports);
router.get('/:domainId', getDomainReport);
router.delete('/:domainId', deleteReport);

module.exports = router;