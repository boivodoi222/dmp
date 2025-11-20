const { poolPromise } = require('../config/db');
const DeviceAssignment = require('../models/deviceAssignmentModel');

class DeviceAssignmentRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM DeviceAssignments');
    return result.recordset.map(row => new DeviceAssignment(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('AssignmentID', id)
      .query('SELECT * FROM DeviceAssignments WHERE AssignmentID = @AssignmentID');
    return  new DeviceAssignment(result.recordset[0]);
  }

  async getByDeviceId(deviceId) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', deviceId)
      .query('SELECT * FROM DeviceAssignments WHERE DeviceID = @DeviceID AND ReturnedDate IS NULL');
    return new DeviceAssignment(result.recordset[0]);
  }

  async getActiveByUserId(userId) {
    const pool = await poolPromise;
    const query = `
      SELECT da.*, 
             d.DeviceCode, d.DeviceName, d.DeviceTypeID, d.SerialNumber, d.AssetTag, d.Notes AS DeviceNotes
      FROM DeviceAssignments da
      JOIN Devices d ON da.DeviceID = d.DeviceID
      WHERE da.UserID = @UserID AND da.ReturnedDate IS NULL
    `;
    const result = await pool.request()
      .input('UserID', userId)
      .query(query);

    return new DeviceAssignment(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', data.DeviceID)
      .input('UserID', data.UserID)
      .input('AssignedDate', data.AssignedDate ?? new Date())
      .input('ReturnedDate', data.ReturnedDate ?? null)
      .input('Notes', data.Notes ?? null)
      .query(`
        INSERT INTO DeviceAssignments (DeviceID, UserID, AssignedDate, ReturnedDate, Notes)
        OUTPUT INSERTED.*
        VALUES (@DeviceID, @UserID, @AssignedDate, @ReturnedDate, @Notes)
      `);
    return  new DeviceAssignment(result.recordset[0]);
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('AssignmentID', id)
      .input('ReturnedDate', data.ReturnedDate || new Date())
      .input('Notes', data.Notes )
      .query(`
        UPDATE DeviceAssignments
        SET 
            ReturnedDate = @ReturnedDate,
            Notes = @Notes
        OUTPUT INSERTED.*
        WHERE AssignmentID = @AssignmentID
      `);
    return new DeviceAssignment(result.recordset[0]);
  }

  async deleteById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('AssignmentID', id)
      .query('DELETE FROM DeviceAssignments WHERE AssignmentID = @AssignmentID');
    return { success: true };
  }
};

module.exports = new DeviceAssignmentRepository;
