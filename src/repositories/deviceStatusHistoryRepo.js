const { poolPromise } = require('../config/db');
const DeviceStatusHistory = require('../models/deviceStatusHistoryModel');

class DeviceStatusHistoryRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query(`
      SELECT h.*
              FROM DeviceStatusHistory h
              INNER JOIN (
                SELECT DeviceID, MAX(StatusHistoryID) AS LatestStatusHistoryID
                FROM DeviceStatusHistory
                GROUP BY DeviceID
              ) latest
              ON h.DeviceID = latest.DeviceID
              AND h.StatusHistoryID = latest.LatestStatusHistoryID;
      `);
    return result.recordset.map(row => new DeviceStatusHistory(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('StatusHistoryID', id)
      .query('SELECT * FROM DeviceStatusHistory WHERE StatusHistoryID = @StatusHistoryID');
    return new DeviceStatusHistory(result.recordset[0]);
  }

// lấy trạng thái  thiết bị mới nhất
  async getLatestByDeviceId(deviceId) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', deviceId)
      .query(`
        SELECT TOP 1 dsh.*, ds.StatusName
        FROM DeviceStatusHistory dsh
        LEFT JOIN DeviceStatuses ds ON dsh.StatusID = ds.StatusID
        WHERE dsh.DeviceID = @DeviceID
        ORDER BY dsh.ChangedAt DESC
      `);
    return new DeviceStatusHistory(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', data.DeviceID)
      .input('StatusID', data.StatusID)
      .input('ChangedAt', data.ChangedAt || new Date().toISOString())
      .input('ChangedBy', data.ChangedBy)
      .input('Notes', data.Notes)
      .query(`
        INSERT INTO DeviceStatusHistory (DeviceID, StatusID, ChangedAt, ChangedBy, Notes)
        OUTPUT INSERTED.*
        VALUES (@DeviceID, @StatusID, @ChangedAt, @ChangedBy, @Notes)
      `);
    return new DeviceStatusHistory(result.recordset[0]);
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('StatusHistoryID', id)
      .input('DeviceID', data.DeviceID)
      .input('StatusID', data.StatusID)
      .input('ChangedAt', data.ChangedAt || new Date().toISOString())
      .input('ChangedBy', data.ChangedBy)
      .input('Notes', data.Notes)
      .query(`
        UPDATE DeviceStatusHistory SET
          DeviceID = @DeviceID,
          StatusID = @StatusID,
          ChangedAt = @ChangedAt,
          ChangedBy = @ChangedBy,
          Notes = @Notes
        WHERE StatusHistoryID = @StatusHistoryID;

        SELECT * FROM DeviceStatusHistory WHERE StatusHistoryID = @StatusHistoryID;
      `);
    return new DeviceStatusHistory(result.recordset[0]);
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('StatusHistoryID', id)
      .query('DELETE FROM DeviceStatusHistory WHERE StatusHistoryID = @StatusHistoryID');
    return { message: 'Deleted successfully', StatusHistoryID: id };
  }



}

module.exports = new DeviceStatusHistoryRepository();
