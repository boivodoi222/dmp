const express = require("express");
const DisposalController = require("../controllers/disposalController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.get("/disposal", authenticate, authorize(['admin', 'manager', 'user','managementboard']), DisposalController.getAllDisposals);
router.get("/disposal/:id", authenticate, authorize(['admin', 'manager', 'user','managementboard']), DisposalController.getDisposalDetailsById);
router.post("/disposal", authenticate, authorize('admin'), DisposalController.createDisposal);
router.put("/disposal/:id", authenticate, authorize(['admin','managementboard']), DisposalController.updateDisposal);
router.delete("/disposal/:id", authenticate, authorize('admin'), DisposalController.deleteDisposalRecord);

module.exports = router;