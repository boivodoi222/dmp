const {poolPromise } = require('../config/db');
const User = require('../models/userModel');
class UserRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Users');
    return result.recordset.map(row => new User(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('UserID',id)
      .query('SELECT * FROM Users WHERE UserID = @UserID');
    return new User(result.recordset[0]);
  }

  async findByUsername(Username) {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .input("Username", Username)
      .query("SELECT * FROM Users WHERE Username = @Username");
    return new User(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('FullName', data.FullName)
      .input('EmployeeID', data.EmployeeID)
      .input('DepartmentID', data.DepartmentID)
      .input('Role', data.Role ?? 'user')
      .input('Username', data.Username)
      .input('Password', data.Password)
      .input('Email', data.Email)
      .query(`
        INSERT INTO Users (FullName, EmployeeID, DepartmentID, Role, Username, Password, Email)
        OUTPUT INSERTED.*
        VALUES (@FullName, @EmployeeID, @DepartmentID, @Role, @Username, @Password, @Email)
      `);

    return new User(result.recordset[0]);
  }


  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('UserID', id)
      .input('Role', data.Role)
      .query(`
        UPDATE Users SET 
        Role = @Role
        WHERE UserID = @UserID; 
        SELECT * FROM Users WHERE UserID = @UserID
      `);
    return new User(result.recordset[0]);
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('UserID', id)
      .query('DELETE FROM Users WHERE UserID = @UserID');
    return { deleted: true, UserID: id };
  }


}

module.exports = new UserRepository;


