const ComputerDetailRepository = require('../repositories/computerDetailRepo');
const DeviceMonitoringRepository = require('../repositories/deviceMonitoringRepo');
const DeviceSecurityStatusRepository = require('../repositories/deviceSecurityStatusRepo');
const InstalledSoftwareRepository = require('../repositories/installedSoftwareRepo');
const NetworkInfoRepository = require('../repositories/networkInfoRepo');
const OSInfoRepository = require('../repositories/osinfoRepo');

class DetailServices {
  // ComputerDetail
  async getAllComputerDetail() {
    return await ComputerDetailRepository.getAll();
  }

  async getComputerDetailById(id) {
    return await ComputerDetailRepository.getById(id);
  }

  async createComputerDetail(data) {
    return await ComputerDetailRepository.create(data);
  }

  async updateComputerDetail(id, data) {
    return await ComputerDetailRepository.update(id, data);
  }

  async deleteComputerDetail(id) {
    await ComputerDetailRepository.delete(id);
    return { message: 'Computer deleted successfully', ComputerID: id };
  }
  // DeviceMonitoring
  async getAllDeviceMonitoring() {
    return await DeviceMonitoringRepository.getAll();
  }

  async getByIdDeviceMonitoring(id) {
    return await DeviceMonitoringRepository.getById(id);
  }

  async createDeviceMonitoring(data) {
    return await DeviceMonitoringRepository.create(data);
  }

  async updateDeviceMonitoring(id, data) {
    return await DeviceMonitoringRepository.update(id, data);
  }

  async deleteDeviceMonitoring(id) {
    return await DeviceMonitoringRepository.delete(id);
  }

  async getByDeviceId(deviceId) {
    return await DeviceMonitoringRepository.getByDeviceId(deviceId);

  }

  async upsertByDeviceId(deviceId, data) {
    return await DeviceMonitoringRepository.upsertByDeviceId(deviceId, data);

  }

  // DeviceSecurityStatus
  async getAllDeviceSecurityStatus() {
    return await DeviceSecurityStatusRepository.getAll();
  }

  async getByIdDeviceSecurityStatus(id) {
    return await DeviceSecurityStatusRepository.getById(id);
  }

  async createDeviceSecurityStatus(data) {
    return await DeviceSecurityStatusRepository.create(data);
  }

  async updateDeviceSecurityStatus(id, data) {
    return await DeviceSecurityStatusRepository.update(id, data);
  }

  async deleteDeviceSecurityStatus(id) {
    return await DeviceSecurityStatusRepository.delete(id);
  }
  // InstalledSoftware
  async getAllInstalledSoftware() {
    return await InstalledSoftwareRepository.getAll();
  }

  async getByIdInstalledSoftware(id) {
    return await InstalledSoftwareRepository.getById(id);
  }

  async createInstalledSoftware(data) {
    return await InstalledSoftwareRepository.create(data);
  }

  async updateInstalledSoftware(id, data) {
    return await InstalledSoftwareRepository.update(id, data);
  }

  async deleteInstalledSoftware(id) {
    return await InstalledSoftwareRepository.delete(id);
  }
  // NetworkInfo
  async getAllNetworkInfo() {
    return await NetworkInfoRepository.getAll();
  }

  async getByIdNetworkInfo(id) {
    return await NetworkInfoRepository.getById(id);
  }

  async createNetworkInfo(data) {
    return await NetworkInfoRepository.create(data);

  }

  async updateNetworkInfo(id, data) {
    const existing = await NetworkInfoRepository.getById(id);
    if (!existing) {
      return await NetworkInfoRepository.create({ ...data, DeviceID: id });
    }
    await repo.update(id, data);
    return { updated: true };
  }

  async deleteNetworkInfo(id) {
    const deleted = await NetworkInfoRepository.delete(id);
    return { deleted };
  }
  // OSInfo
  async getAllOSInfo() {
    return await OSInfoRepository.getAll();

  }

  async getByIdOSInfo(id) {
    return await OSInfoRepository.getById(id);

  }

  async createOSInfo(data) {
    return await OSInfoRepository.create(data);

  }

  async updateOSInfo(id, data) {
    return await OSInfoRepository.update(id, data);

  }

  async deleteOSInfo(id) {
    return await OSInfoRepository.delete(id);
  }
}

module.exports = new DetailServices();
