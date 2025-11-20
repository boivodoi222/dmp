const { poolPromise } = require('../config/db');
const DeviceType = require('../models/deviceTypeModel');

class DeviceTypeRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM DeviceTypes');
    return result.recordset.map(row => new DeviceType(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceTypeID', id)
      .query('SELECT * FROM DeviceTypes WHERE DeviceTypeID = @DeviceTypeID');
    return result.recordset[0].map(row => new DeviceType(row)) ?? null;
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('TypeName', data.TypeName)
      .query('INSERT INTO DeviceTypes (TypeName) OUTPUT INSERTED.* VALUES (@TypeName)');
    return result.recordset[0].map(row => new DeviceType(row));
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceTypeID', id)
      .input('TypeName', data.TypeName)
      .query(`
        UPDATE DeviceTypes SET TypeName = @TypeName
        WHERE DeviceTypeID = @DeviceTypeID;
        SELECT * FROM DeviceTypes WHERE DeviceTypeID = @DeviceTypeID
      `);
    return result.recordset[0].map(row => new DeviceType(row));
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('DeviceTypeID', id)
      .query('DELETE FROM DeviceTypes WHERE DeviceTypeID = @DeviceTypeID');
    return { message: 'DeviceType deleted successfully', DeviceTypeID: id };
  }

  async getDeviceCountByType() {
    const pool = await poolPromise;
    const result = await pool.request().query(`
      SELECT dt.TypeName, COUNT(d.DeviceID) AS DeviceCount
      FROM Devices d
      LEFT JOIN DeviceTypes dt ON d.DeviceTypeID = dt.DeviceTypeID
      GROUP BY dt.TypeName
    `);
    return result.recordset.map(row => new DeviceType(row));
  }
}

module.exports = new DeviceTypeRepository();
