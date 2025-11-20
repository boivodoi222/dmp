const express = require('express');
const router = express.Router();
const DeviceAlertController = require('../controllers/deviceAlertController');
const authenticate = require('../middleware/authenticate'); // <-- thêm dòng này
const authorize = require('../middleware/authorize');

router.get("/device-alerts", authenticate, authorize(['admin', 'manager', 'user','managementboard']), DeviceAlertController.getAll);
router.get("/device-alerts/recent-alerts", authenticate, authorize(['admin', 'manager', 'user','managementboard']), DeviceAlertController.getRecentAlerts);
// router.get("/device-alerts/latest/:deviceId", DeviceAlertController.getLatestByDeviceId);
router.get("/device-alerts/:id", authenticate, authorize(['admin', 'manager', 'user','managementboard']), DeviceAlertController.getById);
router.post("/device-alerts/", authenticate, authorize(['admin', 'manager']), DeviceAlertController.create);
router.put("/device-alerts/:id", authenticate, authorize(['admin', 'manager']), DeviceAlertController.update);
router.delete("/device-alerts/:id", authenticate, authorize(['admin', 'manager']), DeviceAlertController.delete);

module.exports = router;
