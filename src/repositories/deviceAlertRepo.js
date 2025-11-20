const { poolPromise } = require('../config/db');
const DeviceAlert = require('../models/deviceAlertModel');
class DeviceAlertRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM DeviceAlerts');
    return result.recordset.map(row => new DeviceAlert(row));;
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('AlertID', id)
      .query('SELECT * FROM DeviceAlerts WHERE AlertID = @AlertID');
    return new DeviceAlert(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', data.DeviceID || null)
      .input('AlertType', data.AlertType)
      .input('Message', data.Message)
      .input('Severity', data.Severity)
      .input('DetectedAt', data.DetectedAt)
      .input('IsResolved', data.IsResolved)
      .input('ResolvedAt', data.ResolvedAt)
      .query(`
        INSERT INTO DeviceAlerts (DeviceID, AlertType, Message, Severity, DetectedAt, IsResolved, ResolvedAt)
        OUTPUT INSERTED.*
        VALUES (@DeviceID, @AlertType, @Message, @Severity, @DetectedAt, @IsResolved, @ResolvedAt)
      `);
    return new DeviceAlert(result.recordset[0]);
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('AlertID', id)
      .input('IsResolved', data.IsResolved)
      .input('ResolvedAt', data.ResolvedAt)
      .query(`
        UPDATE DeviceAlerts
        SET 
            IsResolved = @IsResolved,
            ResolvedAt = @ResolvedAt
        WHERE AlertID = @AlertID;

        SELECT * FROM DeviceAlerts WHERE AlertID = @AlertID;
      `);
    return new DeviceAlert(result.recordset[0]);
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('AlertID', id)
      .query('DELETE FROM DeviceAlerts WHERE AlertID = @AlertID');
    return new DeviceAlert(result.recordset);;
  }

  
  // alertRepository.ts
async getRecentAlerts() {
  const pool = await poolPromise;
  const result = await pool.request()
    .query(`
      SELECT 
          da.AlertID,
          da.DeviceID,
          d.DeviceCode,
          d.DeviceName,
          da.AlertType,
          da.Message,
          da.Severity,
          da.DetectedAt
      FROM DeviceAlerts da
      JOIN Devices d ON da.DeviceID = d.DeviceID
      WHERE da.DetectedAt >= DATEADD(DAY, -7, GETDATE())
      ORDER BY da.DetectedAt DESC
    `);
  return result.recordset.map(row => new DeviceAlert(row));
}

};


module.exports = new DeviceAlertRepository;
