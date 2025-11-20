const express = require("express");
const DeviceStatusController = require("../controllers/deviceStatusController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.get("/device-statuses/latest/:deviceId", authenticate, authorize(['admin', 'manager', 'user','managementboard']), DeviceStatusController.getLatestByDeviceId);
router.get("/device-statuses/history", authenticate, authorize(['admin', 'manager', 'user','managementboard']), DeviceStatusController.getAllStatusHistory);
router.get("/device-statuses", authenticate, authorize(['admin', 'manager', 'user','managementboard']), DeviceStatusController.getAllStatuses);
router.post("/device-statuses/history", authenticate, authorize('admin'), DeviceStatusController.createStatusHistory);
router.post("/device-statuses", authenticate, authorize('admin'), DeviceStatusController.createStatus);
router.delete("/device-statuses/:id", authenticate, authorize('admin'), DeviceStatusController.deleteStatus);

module.exports = router;
