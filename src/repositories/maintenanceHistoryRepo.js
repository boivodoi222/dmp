const { poolPromise } = require('../config/db')
const MaintenanceHistory = require('../models/maintenanceHistoryModel')

class MaintenanceHistoryRepository {
  async getAll() {
    const pool = await poolPromise
    const result = await pool.request().query('SELECT * FROM MaintenanceHistory')
    return result.recordset.map(row => new MaintenanceHistory(row));
  }

  async getByDeviceId(deviceId) {
    const pool = await poolPromise
    const result = await pool.request()
      .input('DeviceID', deviceId)
      .query('SELECT * FROM MaintenanceHistory WHERE DeviceID = @DeviceID')
    return new MaintenanceHistory(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise
    const result = await pool.request()
      .input('DeviceID', data.DeviceID)
      .input('MaintenanceDate', data.MaintenanceDate)
      .input('NextMaintenanceDate', data.NextMaintenanceDate || null)
      .input('MaintenanceType', data.MaintenanceType || "Bảo trì định kỳ")
      .input('Description', data.Description)
      .input('Status', data.Status || 'Bảo trì')
      .query(`
        INSERT INTO MaintenanceHistory
          (DeviceID, MaintenanceDate, NextMaintenanceDate, MaintenanceType, Description, Status)
        OUTPUT INSERTED.*
        VALUES
          (@DeviceID, @MaintenanceDate, @NextMaintenanceDate, @MaintenanceType, @Description, @Status)

      `)
    return new MaintenanceHistory(result.recordset[0]);
  }

  async update(deviceId, data) {
    const pool = await poolPromise
    const result = await pool.request()
      .input('DeviceID', deviceId)
      .input('MaintenanceDate', data.MaintenanceDate)
      .input('NextMaintenanceDate', data.NextMaintenanceDate || null)
      .input('MaintenanceType', data.MaintenanceType)
      .input('Description', data.Description)
      .input('Status', data.Status)
      .query(`
      UPDATE MaintenanceHistory
        SET 
          MaintenanceDate = @MaintenanceDate,
          NextMaintenanceDate = @NextMaintenanceDate,
          MaintenanceType = @MaintenanceType,
          Description = @Description,
          Status = @Status
        WHERE DeviceID = @DeviceID;

      SELECT * FROM MaintenanceHistory WHERE DeviceID = @DeviceID;
    `)
    return new MaintenanceHistory(result.recordset[0]);
  }

    async updatenext(deviceId, data) {
    const pool = await poolPromise
    const result = await pool.request()
      .input('DeviceID', deviceId)
      .input('NextMaintenanceDate', data.NextMaintenanceDate)
      .input('Status', data.Status)
      .query(`
      UPDATE MaintenanceHistory
        SET 
          NextMaintenanceDate = @NextMaintenanceDate,
          Status = @Status
        WHERE DeviceID = @DeviceID;

      SELECT * FROM MaintenanceHistory WHERE DeviceID = @DeviceID;
    `)
    return new MaintenanceHistory(result.recordset[0]);
  }
}

module.exports = new MaintenanceHistoryRepository()
