const express = require("express");
const RequestController = require("../controllers/requestController");
const router = express.Router();
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');

router.get("/request", authenticate, authorize(['admin', 'staff', 'user']), RequestController.getAllRequest );
router.get("/request/:id", authenticate, authorize(['admin', 'staff', 'user']), RequestController.getRequestById);
router.post("/request", authenticate, authorize(['admin', 'staff', 'user']), RequestController.createRequest);
router.put("/request/:id", authenticate, authorize(['admin', 'staff', 'user']), RequestController.updateRequest);
router.delete("/request/:id", authenticate, authorize(['admin', 'staff', 'user']), RequestController.deleteRequest);
router.get("/request-type", authenticate, authorize(['admin', 'staff', 'user']), RequestController.getAllRequestType);
router.get("/request-type/:id", authenticate, authorize(['admin', 'staff', 'user']), RequestController.getRequestTypeById);
router.post("/request-type", authenticate, authorize(['admin', 'staff', 'user']), RequestController.createRequestType);
router.put("/request-type/:id", authenticate, authorize(['admin', 'staff', 'user']), RequestController.updateRequestType);
router.delete("/request-type/:id", authenticate, authorize(['admin', 'staff', 'user']), RequestController.deleteRequestTypeById);

module.exports = router;