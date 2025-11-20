const express = require("express");
const RequestController = require("../controllers/requestController");
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

router.get("/request", authenticate, authorize(['admin', 'manager', 'user','managementboard']), RequestController.getAllRequest );
router.get("/request/:id", authenticate, authorize(['admin', 'manager', 'user','managementboard']), RequestController.getRequestById);
router.post("/request", authenticate, authorize(['admin', 'manager', 'user']), RequestController.createRequest);
router.put("/request/:id", authenticate, authorize(['admin', 'manager', 'user','managementboard']), RequestController.updateRequest);
router.delete("/request/:id", authenticate, authorize(['admin', 'manager', 'user','managementboard']), RequestController.deleteRequest);
router.get("/request-type", authenticate, authorize(['admin', 'manager', 'user','managementboard']), RequestController.getAllRequestType);
router.get("/request-type/:id", authenticate, authorize(['admin', 'manager', 'user','managementboard']), RequestController.getRequestTypeById);
router.post("/request-type", authenticate, authorize(['admin', 'manager', 'user']), RequestController.createRequestType);
router.put("/request-type/:id", authenticate, authorize(['admin', 'manager', 'user','managementboard']), RequestController.updateRequestType);
router.delete("/request-type/:id", authenticate, authorize(['admin', 'manager', 'user','managementboard']), RequestController.deleteRequestTypeById);

module.exports = router;