const express = require("express");
const InventoryEntryController = require("../controllers/inventoryEntryController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.get("/inventory-entries",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  InventoryEntryController.getAllDevices);
router.get("/inventory-entries/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  InventoryEntryController.getInventoryById);
router.post("/inventory-entries",authenticate ,authorize('admin'), InventoryEntryController.createNewInventory);
router.put("/inventory-entries/:id",authenticate ,authorize('admin'), InventoryEntryController.updateInventory);
router.delete("/inventory-entries/:id",authenticate ,authorize('admin'), InventoryEntryController.deleteInventory);

module.exports = router;