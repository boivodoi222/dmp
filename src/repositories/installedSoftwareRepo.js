const { poolPromise } = require('../config/db');
const InstalledSoftware = require('../models/installedSoftwareModel');

class InstalledSoftwareRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM InstalledSoftware');
    return result.recordset.map(row => new InstalledSoftware(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('SoftwareID', id)
      .query('SELECT * FROM InstalledSoftware WHERE SoftwareID = @SoftwareID');
    return result.recordset[0].map(row => new InstalledSoftware(row)) || null;
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', data.DeviceID)
      .input('SoftwareName', data.SoftwareName)
      .input('Version', data.Version)
      .input('InstallDate', data.InstallDate)
      .query(`
        INSERT INTO InstalledSoftware (DeviceID, SoftwareName, Version, InstallDate)
        OUTPUT INSERTED.*
        VALUES (@DeviceID, @SoftwareName, @Version, @InstallDate)
      `);
    return result.recordset[0].map(row => new InstalledSoftware(row));
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('SoftwareID', id)
      .input('DeviceID', data.DeviceID)
      .input('SoftwareName', data.SoftwareName)
      .input('Version', data.Version)
      .input('InstallDate', data.InstallDate)
      .query(`
        UPDATE InstalledSoftware SET
          DeviceID = @DeviceID,
          SoftwareName = @SoftwareName,
          Version = @Version,
          InstallDate = @InstallDate
        WHERE SoftwareID = @SoftwareID;

        SELECT * FROM InstalledSoftware WHERE SoftwareID = @SoftwareID;
      `);
    return result.recordset[0].map(row => new InstalledSoftware(row));
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('SoftwareID', id)
      .query('DELETE FROM InstalledSoftware WHERE SoftwareID = @SoftwareID');
    return { message: 'InstalledSoftware deleted successfully', SoftwareID: id };
  }
}

module.exports = new InstalledSoftwareRepository();
