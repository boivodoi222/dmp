const DeviceStatusService = require('../Services/deviceStatusService');

class DeviceStatusController {
  // lấy trạng thái thiết bị mới nhất
  async getLatestByDeviceId(req, res) {
    try {
      const { deviceId } = req.params;
      const status = await DeviceStatusService.getLatestByDeviceId(deviceId);
      if (!status) {
        return res.status(404).json({ message: 'Không tìm thấy trạng thái thiết bị' });
      }
      res.json(status);
    } catch (error) {
      console.error('Lỗi khi lấy trạng thái thiết bị mới nhất:', error);
      res.status(500).json({ message: 'Lỗi máy chủ nội bộ' });
    }
  }
// lấy toàn bộ lịch sử trạng thái
  async getAllStatusHistory(req, res) {
    try {
      const histories = await DeviceStatusService.getAllStatusHistory();
      res.json(histories);
    } catch (error) {
      console.error('Lỗi khi lấy lịch sử trạng thái:', error);
      res.status(500).json({ message: 'Lỗi máy chủ nội bộ' });
    }
  }
// lấy toàn bộ trạng thái
  async getAllStatuses(req, res) {
    try {
      const statuses = await DeviceStatusService.getAllStatuses();
      res.json(statuses);
    } catch (error) {
      console.error('Lỗi khi lấy tất cả trạng thái:', error);
      res.status(500).json({ message: 'Lỗi máy chủ nội bộ' });
    }
  }
  // thêm lịch sử trạng thái mới
  async createStatusHistory(req, res) {
    try {
      const data = req.body;
      const newHistory = await DeviceStatusService.createStatusHistory(data);
      res.status(201).json(newHistory);
    } catch (error) {
      console.error('Lỗi khi tạo lịch sử trạng thái mới:', error);
      res.status(500).json({ message: 'Lỗi máy chủ nội bộ' });
    }
  }
  // thêm trạng thái mới
  async createStatus(req, res) {
    try {
      const data = req.body;
      const newStatus = await DeviceStatusService.createStatus(data);
      res.status(201).json(newStatus);
    } catch (error) {
      console.error('Lỗi khi tạo trạng thái mới:', error);
      res.status(500).json({ message: 'Lỗi máy chủ nội bộ' });
    }
  }
  // xóa trạng thái
  async deleteStatus(req, res) {
    try {
      const { id } = req.params;
      const deleted = await DeviceStatusService.deleteStatus(id);
      if (!deleted) {
        return res.status(404).json({ message: 'Trạng thái không tìm thấy' });
      }
      res.json({ message: 'Xóa trạng thái thành công' });
    } catch (error) {
      console.error('Lỗi khi xóa trạng thái:', error);
      res.status(500).json({ message: 'Lỗi máy chủ nội bộ' });
    }
  }
}

module.exports = new DeviceStatusController();
