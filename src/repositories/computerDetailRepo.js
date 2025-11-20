const { poolPromise } = require('../config/db');
const ComputerDetail = require('../models/computerDetailModel');
class ComputerDetailRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM ComputerDetails');
    return new ComputerDetail(result.recordset);
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('ComputerID', id)
      .query('SELECT * FROM ComputerDetails WHERE ComputerID = @ComputerID');
    return new ComputerDetail(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', data.DeviceID)
      .input('CPUInfo', data.CPUInfo)
      .input('RAM_GB', data.RAM_GB)
      .input('Storage_GB', data.Storage_GB)
      .input('StorageType', data.StorageType)
      .input('ScreenSize', data.ScreenSize)
      .input('IsLaptop', data.IsLaptop)
      .input('HasBattery', data.HasBattery)
      .input('HasWebcam', data.HasWebcam)
      .input('HasFingerprint', data.HasFingerprint)
      .input('TouchScreen', data.TouchScreen)
      .query(`
        INSERT INTO ComputerDetails (
          DeviceID, CPUInfo, RAM_GB, Storage_GB, StorageType, ScreenSize,
          IsLaptop, HasBattery, HasWebcam, HasFingerprint, TouchScreen
        )
        OUTPUT INSERTED.*
        VALUES (
          @DeviceID, @CPUInfo, @RAM_GB, @Storage_GB, @StorageType, @ScreenSize,
          @IsLaptop, @HasBattery, @HasWebcam, @HasFingerprint, @TouchScreen
        )
      `);
    return new ComputerDetail(result.recordset[0]);
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('ComputerID', id)
      .input('DeviceID', data.DeviceID)
      .input('CPUInfo', data.CPUInfo)
      .input('RAM_GB', data.RAM_GB)
      .input('Storage_GB', data.Storage_GB)
      .input('StorageType', data.StorageType)
      .input('ScreenSize', data.ScreenSize)
      .input('IsLaptop', data.IsLaptop)
      .input('HasBattery', data.HasBattery)
      .input('HasWebcam', data.HasWebcam)
      .input('HasFingerprint', data.HasFingerprint)
      .input('TouchScreen', data.TouchScreen)
      .query(`
        UPDATE ComputerDetails
        SET
          DeviceID = @DeviceID,
          CPUInfo = @CPUInfo,
          RAM_GB = @RAM_GB,
          Storage_GB = @Storage_GB,
          StorageType = @StorageType,
          ScreenSize = @ScreenSize,
          IsLaptop = @IsLaptop,
          HasBattery = @HasBattery,
          HasWebcam = @HasWebcam,
          HasFingerprint = @HasFingerprint,
          TouchScreen = @TouchScreen
        WHERE ComputerID = @ComputerID;

        SELECT * FROM ComputerDetails WHERE ComputerID = @ComputerID
      `);
    return new ComputerDetail(result.recordset[0]);
  }

  async delete(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('ComputerID', id)
      .query('DELETE FROM ComputerDetails WHERE ComputerID = @ComputerID');
    return new ComputerDetail(result.recordset);;
  }
};

module.exports = new ComputerDetailRepository;
