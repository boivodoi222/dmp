const { poolPromise } = require('../config/db');
const DeviceStatus = require('../models/deviceStatusModel');

class DeviceStatusRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM DeviceStatuses');
    return result.recordset.map(row => new DeviceStatus(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('StatusID', id)
      .query('SELECT * FROM DeviceStatuses WHERE StatusID = @StatusID');
    return result.recordset[0].map(row => new DeviceStatus(row)) ?? null;
  }


  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('StatusName', data.StatusName)
      .query('INSERT INTO DeviceStatuses (StatusName) OUTPUT INSERTED.* VALUES (@StatusName)');
    return result.recordset[0].map(row => new DeviceStatus(row));
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('StatusID', id)
      .input('StatusName', data.StatusName)
      .query(`
        UPDATE DeviceStatuses SET StatusName = @StatusName
        WHERE StatusID = @StatusID;
        SELECT * FROM DeviceStatuses WHERE StatusID = @StatusID
      `);
    return result.recordset[0].map(row => new DeviceStatus(row));
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('StatusID', id)
      .query('DELETE FROM DeviceStatuses WHERE StatusID = @StatusID');
    return { message: 'Deleted successfully', StatusID: id };
  }
}

module.exports = new DeviceStatusRepository();
