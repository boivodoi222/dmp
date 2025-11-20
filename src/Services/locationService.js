const LocationRepository = require('../repositories/locationRepo');


class LocationServices {
  async getAll() {
    return await LocationRepository.getAll();
  }

  async getById(id) {
    return await LocationRepository.getById(id);
  }

  async create(data) {
    return await LocationRepository.create(data);
  }

  async update(id, data) {
    return await LocationRepository.update(id, data);
  }

  async delete(id) {
    return await LocationRepository.delete(id);
  }
}

module.exports = new LocationServices();
