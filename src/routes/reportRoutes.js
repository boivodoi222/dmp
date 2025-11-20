const express = require("express");
const ReportController = require("../controllers/reportController");
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');


router.get("/reports/v1/overview", authenticate, authorize(['admin', 'staff']), ReportController.overview);
router.get("/reports/v1/alert", authenticate, authorize(['admin', 'staff']), ReportController.alerts);
router.get("/reports/v1/devicebytype", authenticate, authorize(['admin', 'staff']), ReportController.deviceByType);
router.get("/reports/v1/getstatus", authenticate, authorize(['admin', 'staff']), ReportController.getDeviceStatusStatistic);


module.exports = router;
