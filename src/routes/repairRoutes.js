const express = require("express");
const RepairController = require("../controllers/repairController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.get("/repair", authenticate, authorize(['admin', 'manager','managementboard']), RepairController.getAllRepairs );
router.get("/repair/id", authenticate, authorize(['admin', 'manager','managementboard']), RepairController.getRepairById);
router.post("/repair", authenticate, authorize(['admin', 'manager']), RepairController.createRepairRecord);
router.put("/repair/:id", authenticate, authorize(['admin', 'manager','managementboard']), RepairController.updateRepair);
router.delete("/repair/:id", authenticate, authorize(['admin', 'manager','managementboard']), RepairController.deleteRepair);


module.exports = router;
