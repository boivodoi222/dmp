const DeviceAssignmentServices = require('../Services/deviceAssignmentService');

class DeviceAssignmentController  {
  async getAll(req, res) {
    const data = await DeviceAssignmentServices.getAll();
    res.json(data);
  }

  async getById(req, res) {
    const data = await DeviceAssignmentServices.getById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  }

  async getByDeviceId(req, res) {
    const data = await DeviceAssignmentServices.getByDeviceId(req.params.deviceId);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  }

  async getActiveByUserId(req, res) {
    const data = await DeviceAssignmentServices.getActiveByUserId(req.params.userId);
    if (!data) return res.status(404).json({ message: 'No active device assignment found' });
    res.json(data);
  }

  async create(req, res) {
    const result = await DeviceAssignmentServices.create(req.body);
    res.status(201).json(result);
  }

  async ReturnDevice(req, res) {
    const result = await DeviceAssignmentServices.ReturnDevice(req.params.id, req.body);
    res.json(result);
  }

  async delete(req, res) {
    const result = await DeviceAssignmentServices.delete(req.params.id);
    res.json(result);
  }

  async assignDevice(req, res) {
    const data = await DeviceAssignmentServices.assignDevice(req.body);
    res.json(data);
  }
};

module.exports = new DeviceAssignmentController;
