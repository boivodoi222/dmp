const DeviceAlertRepository = require('../repositories/deviceAlertRepo');

class DeviceAlertServices {
  async getAll() {
    return await DeviceAlertRepository.getAll();
  }

  async getById(id) {
    return await DeviceAlertRepository.getById(id);
  }

  async create(data) {
    return await DeviceAlertRepository.create(data);
  }

  async update(id, data) {
    return await DeviceAlertRepository.update(id, data);
  }

  async delete(id) {
    await DeviceAlertRepository.delete(id);
    return { message: 'DeviceAlert deleted successfully', AlertID: id };
  }
  async getRecentAlerts() {
    return DeviceAlertRepository.getRecentAlerts();

  }

  async getLatestByDeviceId(deviceId) {
    return await DeviceAlertRepository.getLatestByDeviceId(deviceId); 
  }

}

module.exports = new DeviceAlertServices();
