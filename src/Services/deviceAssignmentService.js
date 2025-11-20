const DeviceStatusHistoryRepository = require('../repositories/deviceStatusHistoryRepo');
const DeviceAssignmentRepository = require('../repositories/deviceAssignmentRepo');


class DeviceAssignmentServices {
  // lấy toàn bộ thông tin bảng assignment
  async getAll() {
    return await DeviceAssignmentRepository.getAll();
  }
  // lấy thông tin bảng assignment theo ID
  async getById(id) {
    return await DeviceAssignmentRepository.getById(id);
  }
  // lấy thông tin bảng assignment
  async getByDeviceId(deviceId) {
    return await DeviceAssignmentRepository.getByDeviceId(deviceId);
  }
  // Lấy thông tin thiết bị đang được gán cho user
  async getActiveByUserId(userId) {
    const row = await DeviceAssignmentRepository.getActiveByUserId(userId);
    if (!row) return null;
    return new DeviceAssignment(row);
  }
  // tạo mới bản ghi assignment
  async create(data) {
    return await DeviceAssignmentRepository.create(data);
  }
  // cập nhật bản ghi assignment
  async ReturnDevice(id, unAssignData) {

    const unAssign = await DeviceAssignmentRepository.update(id, unAssignData);
    const newStatus = await DeviceStatusHistoryRepository.create({
      DeviceID: unAssign.DeviceID,
      StatusID: 1, // Đang sử dụng
      ChangedAt: new Date(),
      ChangedBy: 'System',
      Notes: 'Thu hồi từ người sử dụng',
    });

    return { unAssign, newStatus };
  }

  // Gán thiết bị cho người dùng
  async assignDevice(assignData) {
    const newAssign = await DeviceAssignmentRepository.create(assignData)
    const newStatus = await DeviceStatusHistoryRepository.create({
      DeviceID: newAssign.DeviceID,
      StatusID: 2, // Đang sử dụng
      ChangedAt: new Date(),
      ChangedBy: 'System',
      Notes: 'Bàn giao tới người dùng',
    });

    return { newAssign, newStatus };
  }

  // xóa bản ghi assignment
  async delete(id) {
    return await DeviceAssignmentRepository.deleteById(id);
  }

}

module.exports = new DeviceAssignmentServices();
