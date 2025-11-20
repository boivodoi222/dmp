const express = require("express");
const LocationController = require("../controllers/locationController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.get("/locations",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  LocationController.getAll);
router.get("/locations/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  LocationController.getById);
router.post("/locations",authenticate ,authorize('admin'), LocationController.create);
router.put("/locations/:id",authenticate ,authorize('admin'), LocationController.update);
router.delete("/locations/:id",authenticate ,authorize('admin'), LocationController.delete);

module.exports = router;
