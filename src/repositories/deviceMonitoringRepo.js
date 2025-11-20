const { poolPromise } = require('../config/db');
const DeviceMonitoring = require('../models/deviceMonitoringModel');

class DeviceMonitoringRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM DeviceMonitoring');
    return result.recordset.map(row => new DeviceMonitoring(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MonitoringID', id)
      .query('SELECT * FROM DeviceMonitoring WHERE MonitoringID = @MonitoringID');
    return new DeviceMonitoring(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', parseInt(data.DeviceID))
      .input('LastOnline', data.lastOnline || new Date())
      .input('UptimeMinutes', data.uptimeMinutes)
      .input('CPUUsagePercent', data.cpuUsagePercent)
      .input('RAMUsagePercent', data.ramUsagePercent)
      .input('FreeDiskSpacePercent', data.freeDiskSpacePercent)
      .input('TemperatureCPU', data.temperatureCPU)
      .input('TemperatureGPU', data.temperatureGPU)
      .input('NetworkInKB', data.networkInKB)
      .input('NetworkOutKB', data.networkOutKB)
      .input('CollectedAt', DeviceMonitoringRepository.parseDateSafe(data.collectedAt))
      .query(`
        INSERT INTO DeviceMonitoring (
          DeviceID, LastOnline, UptimeMinutes, CPUUsagePercent, RAMUsagePercent,
          FreeDiskSpacePercent, TemperatureCPU, TemperatureGPU, NetworkInKB,
          NetworkOutKB, CollectedAt
        )
        OUTPUT INSERTED.*
        VALUES (
          @DeviceID, @LastOnline, @UptimeMinutes, @CPUUsagePercent, @RAMUsagePercent,
          @FreeDiskSpacePercent, @TemperatureCPU, @TemperatureGPU, @NetworkInKB,
          @NetworkOutKB, @CollectedAt
        )
      `);
    return new DeviceMonitoring(result.recordset[0]);
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('MonitoringID', id)
      .input('DeviceID', parseInt(data.DeviceID))
      .input('LastOnline', data.lastOnline || new Date())
      .input('UptimeMinutes', data.uptimeMinutes)
      .input('CPUUsagePercent', data.cpuUsagePercent)
      .input('RAMUsagePercent', data.ramUsagePercent)
      .input('FreeDiskSpacePercent', data.freeDiskSpacePercent)
      .input('TemperatureCPU', data.temperatureCPU)
      .input('TemperatureGPU', data.temperatureGPU)
      .input('NetworkInKB', data.networkInKB)
      .input('NetworkOutKB', data.networkOutKB)
      .input('CollectedAt', DeviceMonitoringRepository.parseDateSafe(data.collectedAt))
      .query(`
        UPDATE DeviceMonitoring SET
          DeviceID = @DeviceID,
          LastOnline = @LastOnline,
          UptimeMinutes = @UptimeMinutes,
          CPUUsagePercent = @CPUUsagePercent,
          RAMUsagePercent = @RAMUsagePercent,
          FreeDiskSpacePercent = @FreeDiskSpacePercent,
          TemperatureCPU = @TemperatureCPU,
          TemperatureGPU = @TemperatureGPU,
          NetworkInKB = @NetworkInKB,
          NetworkOutKB = @NetworkOutKB,
          CollectedAt = @CollectedAt
        WHERE MonitoringID = @MonitoringID;

        SELECT * FROM DeviceMonitoring WHERE MonitoringID = @MonitoringID;
      `);
    return new DeviceMonitoring(result.recordset[0]);
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('MonitoringID', id)
      .query('DELETE FROM DeviceMonitoring WHERE MonitoringID = @MonitoringID');
    return { MonitoringID: id };
  }
// Get the latest monitoring record by DeviceID
  async getByDeviceId(deviceId) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', deviceId)
      .query('SELECT TOP 1 * FROM DeviceMonitoring WHERE DeviceID = @DeviceID ORDER BY CollectedAt DESC');
    return new DeviceMonitoring(result.recordset[0]);
  }
// Upsert monitoring record by DeviceID
  async upsertByDeviceId(deviceId, data) {
    const pool = await poolPromise;
    const check = await pool.request()
      .input('DeviceID', parseInt(deviceId))
      .query('SELECT TOP 1 MonitoringID FROM DeviceMonitoring WHERE DeviceID = @DeviceID');
    if (!check.recordset.length) {
      return await DeviceMonitoringRepository.create({ ...data, DeviceID: deviceId });
    }
    return await DeviceMonitoringRepository.update(
      check.recordset[0].MonitoringID,
      { ...data, DeviceID: deviceId }
    );
  }

  parseDateSafe(value) {
    const d = new Date(value);
    return isNaN(d.getTime()) ? new Date() : d;
  }
};

module.exports = new DeviceMonitoringRepository;
