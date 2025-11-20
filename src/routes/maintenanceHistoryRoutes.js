const express = require("express");
const MaintenanceHistoryController = require("../controllers/maintenanceHistoryController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.get("/maintenance-history",authenticate, authorize(['admin', 'staff', 'user']),  MaintenanceHistoryController.getAll);
router.get("/maintenance-history/:deviceId",authenticate, authorize(['admin', 'staff', 'user']),  MaintenanceHistoryController.getByDeviceId);
router.post("/maintenance-history",authenticate ,authorize('admin'), MaintenanceHistoryController.create);
router.put("/maintenance-history/:deviceId",authenticate ,authorize('admin'), MaintenanceHistoryController.update);
router.patch("/maintenance-history/device/:deviceId",authenticate ,authorize('admin'), MaintenanceHistoryController.updatenext);


module.exports = router;
