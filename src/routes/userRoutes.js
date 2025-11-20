const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');


router.post('/auth/register', UserController.register);
router.post('/auth/login', UserController.login);

router.get("/users",authenticate, authorize(['admin', 'staff', 'user']),  UserController.getAll);
router.get("/users/:id",authenticate, authorize(['admin', 'staff', 'user']),  UserController.getById);
router.post("/users",authenticate ,authorize('admin'), UserController.create);
router.put("/users/:id",authenticate ,authorize('admin'), UserController.update);
router.delete("/users/:id", authenticate, authorize('admin'), UserController.delete);

module.exports = router;
