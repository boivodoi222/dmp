const { poolPromise } = require('../config/db');
const Department = require('../models/departmentModel');
class DepartmentRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Departments');
    return result.recordset.map(row => new Department(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DepartmentID', id)
      .query('SELECT * FROM Departments WHERE DepartmentID = @DepartmentID');
    return new Department(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DepartmentName', data.DepartmentName)
      .query(`
        INSERT INTO Departments (DepartmentName)
        OUTPUT INSERTED.*
        VALUES (@DepartmentName)
      `);
    return new Department(result.recordset[0]);
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DepartmentID', id)
      .input('DepartmentName', data.DepartmentName)
      .query(`
        UPDATE Departments
        SET DepartmentName = @DepartmentName
        WHERE DepartmentID = @DepartmentID;

        SELECT * FROM Departments WHERE DepartmentID = @DepartmentID
      `);
    return new Department(result.recordset[0]);
  }

  async delete(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DepartmentID', id)
      .query('DELETE FROM Departments WHERE DepartmentID = @DepartmentID');
    return new Department(result.recordset[0]);
  }
};

module.exports = new DepartmentRepository;
