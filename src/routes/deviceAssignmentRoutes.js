const express = require("express");
const DeviceAssignmentController = require("../controllers/deviceAssignmentController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.get("/device-assignments",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DeviceAssignmentController.getAll);
router.get("/device-assignments/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DeviceAssignmentController.getById);
router.post("/device-assignments",authenticate ,authorize('admin'), DeviceAssignmentController.create);
router.put("/device-assignments/return/:id",authenticate ,authorize('admin'), DeviceAssignmentController.ReturnDevice);
router.delete("/device-assignments/:id",authenticate ,authorize('admin'), DeviceAssignmentController.delete);
router.get('/device-assignments/by-device/:deviceId', DeviceAssignmentController.getByDeviceId);
router.get('/device-assignments/active-by-user/:userId', DeviceAssignmentController.getActiveByUserId);
router.post('/device-assignments/assign',authenticate ,authorize('admin'), DeviceAssignmentController.assignDevice);
module.exports = router;
