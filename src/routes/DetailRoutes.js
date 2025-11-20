const express = require("express");
const DetailController = require("../controllers/DetailController");
const authenticate = require('../middleware/authenticate');
const authorize = require('../middleware/authorize');
const router = express.Router();


router.get("/computer-detail ",authenticate, authorize(['admin', 'manager', 'user','managementboard']), DetailController.getAllComputerDetail);
router.get("/computer-detail/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']), DetailController.getByIdComputerDetail);
router.post("/computer-detail",authenticate ,authorize('admin'), DetailController.createComputerDetail);
router.put("/computer-detail/:id",authenticate ,authorize('admin'), DetailController.updateComputerDetail);
router.delete("/computer-detail/:id",authenticate ,authorize('admin'), DetailController.deleteComputerDetail);

router.get("/device-monitoring",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DetailController.getAllDeviceMonitoring);
router.get("/device-monitoring/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DetailController.getByIdDeviceMonitoring);
router.post("/device-monitoring/",authenticate ,authorize('admin'), DetailController.createDeviceMonitoring);
router.put("/device-monitoring/:id",authenticate ,authorize('admin'), DetailController.updateDeviceMonitoring);
router.delete("/device-monitoring/:id",authenticate ,authorize('admin'), DetailController.deleteDeviceMonitoring);
// tìm kiếm theo deviceID
router.get("/device-monitoring/device/:deviceId", DetailController.getByDeviceId);
router.put('/device-monitoring/device/:id',authenticate ,authorize('admin'), DetailController.upsertByDeviceId);

router.get("/device-security-status",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DetailController.getAllDeviceSecurityStatus);
router.get("/device-security-status/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DetailController.getByIdDeviceSecurityStatus);
router.post("/device-security-status/",authenticate ,authorize('admin'), DetailController.createDeviceSecurityStatus);
router.put("/device-security-status/:id",authenticate ,authorize('admin'), DetailController.updateDeviceSecurityStatus);
router.delete("/device-security-status/:id",authenticate ,authorize('admin'), DetailController.deleteDeviceSecurityStatus);

router.get("/installed-software",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DetailController.getAllInstalledSoftware);
router.get("/installed-software/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DetailController.getByIdInstalledSoftware);
router.post("/installed-software",authenticate ,authorize('admin'), DetailController.createInstalledSoftware);
router.put("/installed-software/:id",authenticate ,authorize('admin'), DetailController.updateInstalledSoftware);
router.delete("/installed-software/:id",authenticate ,authorize('admin'), DetailController.deleteInstalledSoftware);

router.get("/network-info",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DetailController.getAllNetworkInfo);
router.get("/network-info/:id",authenticate, authorize(['admin', 'manager', 'user']),  DetailController.getByIdNetworkInfo);
router.post("/network-info/",authenticate ,authorize('admin'), DetailController.createNetworkInfo);
router.put("/network-info/:id",authenticate ,authorize('admin'), DetailController.updateNetworkInfo);
router.delete("/network-info/:id",authenticate ,authorize('admin'), DetailController.deleteNetworkInfo);

router.get("/os-info",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DetailController.getAllOSInfo);
router.get("/os-info/:id",authenticate, authorize(['admin', 'manager', 'user','managementboard']),  DetailController.getByIdOSInfo);
router.post("/os-info",authenticate ,authorize('admin'), DetailController.createOSInfo);
router.put("/os-info/:id",authenticate ,authorize('admin'), DetailController.updateOSInfo);
router.delete("/os-info/:id",authenticate ,authorize('admin'), DetailController.deleteOSInfo);



module.exports = router;
