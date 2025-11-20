const DeviceStatusHistoryRepository = require('../repositories/deviceStatusHistoryRepo');
const DeviceStatusRepository = require('../repositories/deviceStatusRepo');

class DeviceStatusServices {
   // lấy lịch sử trạng thái mới nhất theo ID
  async getLatestByDeviceId() {
    return await DeviceStatusHistoryRepository.getAllLatestByDeviceId();
  }
  // lấy lịch sử trạng thái
  async getAllStatusHistory() {
    return await DeviceStatusHistoryRepository.getAll();
  }
  // lấy toàn bộ trạng thái
  async getAllStatus(){
    return await DeviceStatusRepository.getAll();
  }

 // thêm lịch sử trạng thái mới
  async createStatusHistory(data) {
    return await DeviceStatusHistoryRepository.create(data);

  }
  // thêm trạng thái
  async createStatus(data) {
    return await DeviceStatusRepository.create(data);
  }

  // xóa trạng thái
 async deleteStatus(id) {
    return await DeviceStatusRepository.delete(id);
  }

}

module.exports = new DeviceStatusServices();
