const express = require("express");
const RepairController = require("../controllers/repairController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.get("/repair", authenticate, authorize(['admin', 'staff']), RepairController.getAllRepairs );
router.get("/repair/id", authenticate, authorize(['admin', 'staff']), RepairController.getRepairById);
router.post("/repair", authenticate, authorize(['admin', 'staff']), RepairController.createRepairRecord);
router.put("/repair/:id", authenticate, authorize(['admin', 'staff']), RepairController.updateRepair);
router.delete("/repair/:id", authenticate, authorize(['admin', 'staff']), RepairController.deleteRepair);


module.exports = router;
