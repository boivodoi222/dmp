const express = require("express");
const ReportController = require("../controllers/reportController");
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');


router.get("/reports/v1/overview", authenticate, authorize(['admin', 'manager','managementboard']), ReportController.overview);
router.get("/reports/v1/alert", authenticate, authorize(['admin', 'manager','managementboard']), ReportController.alerts);
router.get("/reports/v1/devicebytype", authenticate, authorize(['admin', 'manager','managementboard']), ReportController.deviceByType);
router.get("/reports/v1/getstatus", authenticate, authorize(['admin', 'manager','managementboard']), ReportController.getDeviceStatusStatistic);


module.exports = router;
