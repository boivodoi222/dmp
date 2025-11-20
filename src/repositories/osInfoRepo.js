const { poolPromise } = require('../config/db');

class OSInfoRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM OSInfo');
    return result.recordset;
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('OSInfoID', id)
      .query('SELECT * FROM OSInfo WHERE OSInfoID = @OSInfoID');
    return result.recordset[0] || null;
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', data.DeviceID)
      .input('OSName', data.OSName)
      .input('OSVersion', data.OSVersion)
      .input('IsActivated', data.IsActivated)
      .input('LastWindowsUpdate', data.LastWindowsUpdate)
      .input('ProductKeyStatus', data.ProductKeyStatus)
      .query(`
        INSERT INTO OSInfo (DeviceID, OSName, OSVersion, IsActivated, LastWindowsUpdate, ProductKeyStatus)
        OUTPUT INSERTED.* VALUES (@DeviceID, @OSName, @OSVersion, @IsActivated, @LastWindowsUpdate, @ProductKeyStatus)
      `);
    return result.recordset[0];
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('OSInfoID', id)
      .input('DeviceID', data.DeviceID)
      .input('OSName', data.OSName)
      .input('OSVersion', data.OSVersion)
      .input('IsActivated', data.IsActivated)
      .input('LastWindowsUpdate', data.LastWindowsUpdate)
      .input('ProductKeyStatus', data.ProductKeyStatus)
      .query(`
        UPDATE OSInfo SET
          DeviceID = @DeviceID,
          OSName = @OSName,
          OSVersion = @OSVersion,
          IsActivated = @IsActivated,
          LastWindowsUpdate = @LastWindowsUpdate,
          ProductKeyStatus = @ProductKeyStatus
        WHERE OSInfoID = @OSInfoID;

        SELECT * FROM OSInfo WHERE OSInfoID = @OSInfoID;
      `);
    return result.recordset[0];
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request().input('OSInfoID', id).query('DELETE FROM OSInfo WHERE OSInfoID = @OSInfoID');
    return { deleted: true, OSInfoID: id };
  }
};

module.exports = new OSInfoRepository();
