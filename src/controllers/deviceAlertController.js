const DeviceAlertService = require('../Services/deviceAlertService');

class DeviceAlertController {
  async getAll(req, res) {
    const data = await DeviceAlertService.getAll();
    res.json(data);
  }

  async getById(req, res) {
    const data = await DeviceAlertService.getById(req.params.id);
    if (!data) return res.status(404).json({ message: 'Not found' });
    res.json(data);
  }
  async getLatestByDeviceId(req, res) {
    const result = await DeviceAlertService.getLatestByDeviceId(req.params.deviceId);
    if (!result) return res.status(404).json({ message: 'Not found' });
    res.json(result);
  }

  async create(req, res) {
    const created = await DeviceAlertService.create(req.body);
    res.status(201).json(created);
  }

  async update(req, res) {
    const updated = await DeviceAlertService.update(req.params.id, req.body);
    res.json(updated);
  }

  async delete(req, res) {
    const result = await DeviceAlertService.delete(req.params.id);
    res.json(result);
  }

  async getRecentAlerts(req, res) {
    const data = await DeviceAlertService.getRecentAlerts();
    res.json(data);
  }

  async createAlert(req, res) {
    try {
      const alertData = req.body;
      const alert = await deviceAlertRepo.create(alertData);

      // Gửi email thông báo
      await emailService.sendAlert({
        recipientEmail: alertData.recipientEmail,
        title: alertData.title,
        type: alertData.type,
        deviceName: alertData.deviceName,
        description: alertData.description
      });

      res.status(201).json(alert);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}
module.exports = new DeviceAlertController;
