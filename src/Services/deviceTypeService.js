const DeviceTypeRepository = require('../repositories/deviceTypeRepo');

class DeviceTypeServices {
  async getAll() {
    return await DeviceTypeRepository.getAll();

  }

  async getById(id) {
    return await DeviceTypeRepository.getById(id);

  }

  async create(data) {
    return await DeviceTypeRepository.create(data);

  }

  async update(id, data) {
    return await DeviceTypeRepository.update(id, data);

  }

  async delete(id) {
    return await DeviceTypeRepository.delete(id);
  }

  async getDeviceCountByType() {
    return await DeviceTypeRepository.getDeviceCountByType(); // không cần mapping
  }
}

module.exports = new DeviceTypeServices();
