
const DepartmentService = require('../services/departmentService');

class DepartmentController  {
  // Lấy danh sách tất cả phòng ban
  async getall (req, res) {
    const data = await DepartmentService.getAll();
    res.status(200).json(data);
  }

  // Lấy thông tin phòng ban theo ID
  async getById (req, res)  {
    const { id } = req.params;
    const data = await DepartmentService.getById(id);

    if (!data) {
      return res.status(404).json({ message: 'Department not found' });
    }

    res.status(200).json(data);
  }

  // Tạo mới phòng ban
  async create (req, res)  {
    const created = await DepartmentService.create(req.body);
    res.status(201).json(created);
  }

  // Cập nhật phòng ban
  async update(req, res) {
    const { id } = req.params;
    const updated = await DepartmentService.update(id, req.body);

    if (!updated) {
      return res.status(404).json({ message: 'Department not found' });
    }

    res.status(200).json(updated);
  }

  // Xóa phòng ban
  async delete (req, res) {
    const { id } = req.params;
    const result = await DepartmentService.delete(id);

    if (!result) {
      return res.status(404).json({ message: 'Department not found' });
    }

    res.status(200).json({ message: 'Department deleted successfully' });
  }
};

module.exports = new DepartmentController;
