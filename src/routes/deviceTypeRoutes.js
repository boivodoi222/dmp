const express = require("express");
const DeviceTypeController = require("../controllers/deviceTypeController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();


router.get('/device-types/stats',authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DeviceTypeController.getDeviceCountByType);
router.get("/device-types/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DeviceTypeController.getById);
router.get("/device-types",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DeviceTypeController.getAll);

router.post("/device-types",authenticate ,authorize('admin'), DeviceTypeController.create);
router.put("/device-types/:id",authenticate ,authorize('admin'), DeviceTypeController.update);
router.delete("/device-types/:id",authenticate ,authorize('admin'), DeviceTypeController.delete);


module.exports = router;
