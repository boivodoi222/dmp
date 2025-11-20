const express = require("express");
const DepartmentController = require("../controllers/departmentController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();

router.get("/departments",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DepartmentController.getall);
router.get("/departments/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DepartmentController.getById);
router.post("/departments",authenticate ,authorize('admin'), DepartmentController.create);
router.put("/departments/:id",authenticate ,authorize('admin'), DepartmentController.update);
router.delete("/departments/:id",authenticate ,authorize('admin'), DepartmentController.delete);


module.exports = router;
