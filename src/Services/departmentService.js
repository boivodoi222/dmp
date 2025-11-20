const DepartmentRepository = require('../repositories/departmentRepo');


class DepartmentServices {
  async getAll() {
    return await DepartmentRepository.getAll();
  }

  async getById(id) {
    return await DepartmentRepository.getById(id);
  }

  async create(data) {
    return await DepartmentRepository.create(data);
  }

  async update(id, data) {
    return await DepartmentRepository.update(id, data);
  }

  async delete(id) {
    await DepartmentRepository.delete(id);
    return { message: 'Department deleted successfully', DepartmentID: id };
  }
}

module.exports = new DepartmentServices();
