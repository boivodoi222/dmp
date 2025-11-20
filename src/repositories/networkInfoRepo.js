const { poolPromise } = require('../config/db');
const NetworkInfo = require('../models/networkInfoModel');
class NetworkInfoRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM NetworkInfo');
    return result.recordset;
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', sql.Int, id)
      .query('SELECT * FROM NetworkInfo WHERE DeviceID = @DeviceID');
    return result.recordset[0] || null;
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', sql.Int, data.DeviceID)
      .input('IPAddress', sql.VarChar, data.IPAddress)
      .input('MACAddress', sql.VarChar, data.MACAddress)
      .input('WifiName', sql.VarChar, data.WifiName)
      .input('Hostname', sql.VarChar, data.Hostname)
      .input('NetworkAdapter', sql.VarChar, data.NetworkAdapter)
      .input('IsVPNConnected', sql.Bit, data.IsVPNConnected)
      .input('IsDomainJoined', sql.Bit, data.IsDomainJoined)
      .query(`
        INSERT INTO NetworkInfo (DeviceID, IPAddress, MACAddress, WifiName, Hostname, NetworkAdapter, IsVPNConnected, IsDomainJoined)
        VALUES (@DeviceID, @IPAddress, @MACAddress, @WifiName, @Hostname, @NetworkAdapter, @IsVPNConnected, @IsDomainJoined)
      `);
    return result.rowsAffected[0];
  }

  async update(id, data) {
    const pool = await poolPromise;
    await pool.request()
      .input('IPAddress', sql.VarChar, data.IPAddress)
      .input('MACAddress', sql.VarChar, data.MACAddress)
      .input('WifiName', sql.VarChar, data.WifiName)
      .input('Hostname', sql.VarChar, data.Hostname)
      .input('NetworkAdapter', sql.VarChar, data.NetworkAdapter)
      .input('IsVPNConnected', sql.Bit, data.IsVPNConnected)
      .input('IsDomainJoined', sql.Bit, data.IsDomainJoined)
      .input('DeviceID', sql.Int, id)
      .query(`
        UPDATE NetworkInfo SET
          IPAddress = @IPAddress,
          MACAddress = @MACAddress,
          WifiName = @WifiName,
          Hostname = @Hostname,
          NetworkAdapter = @NetworkAdapter,
          IsVPNConnected = @IsVPNConnected,
          IsDomainJoined = @IsDomainJoined
        WHERE DeviceID = @DeviceID
      `);
    return true;
  }

  async delete(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', sql.Int, id)
      .query('DELETE FROM NetworkInfo WHERE DeviceID = @DeviceID');
    return result.rowsAffected[0] > 0;
  }
}

module.exports = new NetworkInfoRepository();
