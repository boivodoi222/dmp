const { poolPromise } = require('../config/db');
const DeviceSecurityStatus = require('../models/deviceSecurityStatusModel');

class DeviceSecurityStatusRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM DeviceSecurityStatus');
    return result.recordset.map(row => new DeviceSecurityStatus(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('SecurityStatusID', id)
      .query('SELECT * FROM DeviceSecurityStatus WHERE SecurityStatusID = @SecurityStatusID');
    return result.recordset[0].map(row => new DeviceSecurityStatus(row));
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', data.DeviceID)
      .input('FirewallEnabled', data.FirewallEnabled)
      .input('BitLockerEnabled', data.BitLockerEnabled)
      .input('AntivirusInstalled', data.AntivirusInstalled)
      .input('UsbPortEnabled', data.UsbPortEnabled)
      .input('RemoteDesktopEnabled', data.RemoteDesktopEnabled)
      .input('LastScanDate', data.LastScanDate)
      .input('Notes', data.Notes)
      .query(`
        INSERT INTO DeviceSecurityStatus (
          DeviceID, FirewallEnabled, BitLockerEnabled, AntivirusInstalled,
          UsbPortEnabled, RemoteDesktopEnabled, LastScanDate, Notes
        )
        OUTPUT INSERTED.*
        VALUES (
          @DeviceID, @FirewallEnabled, @BitLockerEnabled, @AntivirusInstalled,
          @UsbPortEnabled, @RemoteDesktopEnabled, @LastScanDate, @Notes
        )
      `);
    return result.recordset[0].map(row => new DeviceSecurityStatus(row));
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('SecurityStatusID', id)
      .input('DeviceID', data.DeviceID)
      .input('FirewallEnabled', data.FirewallEnabled)
      .input('BitLockerEnabled', data.BitLockerEnabled)
      .input('AntivirusInstalled', data.AntivirusInstalled)
      .input('UsbPortEnabled', data.UsbPortEnabled)
      .input('RemoteDesktopEnabled', data.RemoteDesktopEnabled)
      .input('LastScanDate', data.LastScanDate)
      .input('Notes', data.Notes)
      .query(`
        UPDATE DeviceSecurityStatus SET
          DeviceID = @DeviceID,
          FirewallEnabled = @FirewallEnabled,
          BitLockerEnabled = @BitLockerEnabled,
          AntivirusInstalled = @AntivirusInstalled,
          UsbPortEnabled = @UsbPortEnabled,
          RemoteDesktopEnabled = @RemoteDesktopEnabled,
          LastScanDate = @LastScanDate,
          Notes = @Notes
        WHERE SecurityStatusID = @SecurityStatusID;

        SELECT * FROM DeviceSecurityStatus WHERE SecurityStatusID = @SecurityStatusID;
      `);
    return result.recordset[0].map(row => new DeviceSecurityStatus(row));
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('SecurityStatusID', id)
      .query('DELETE FROM DeviceSecurityStatus WHERE SecurityStatusID = @SecurityStatusID');
    return { message: 'Deleted', SecurityStatusID: id };
  }
}

module.exports = new DeviceSecurityStatusRepository();
