const DeviceTypeService = require('../Services/deviceTypeService');

class DeviceTypeController {
  async getAll(req, res) {
    const result = await DeviceTypeService.getAll();
    res.json(result);
  }

  async getById(req, res) {
    const result = await DeviceTypeService.getById(req.params.id);
    if (!result) return res.status(404).json({ message: 'Not found' });
    res.json(result);
  }

  async create(req, res) {
    const result = await DeviceTypeService.create(req.body);
    res.status(201).json(result);
  }

  async update(req, res) {
    const result = await devicDeviceTypeServiceType.update(req.params.id, req.body);
    res.json(result);
  }

  async delete(req, res) {
    const result = await DeviceTypeService.delete(req.params.id);
    res.json(result);
  }

  async getDeviceCountByType(req, res) {
    const result = await DeviceTypeService.getDeviceCountByType();
    res.json(result);
  }
}

module.exports = new DeviceTypeController();
