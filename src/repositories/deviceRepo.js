const { poolPromise } = require('../config/db');
const Device = require('../models/deviceModel');

class DeviceRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Devices');
    return result.recordset.map(row => new Device(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', id)
      .query('SELECT * FROM Devices WHERE DeviceID = @DeviceID');
    return new Device(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceCode', data.DeviceCode)
      .input('DeviceName', data.DeviceName)
      .input('DeviceTypeID', data.DeviceTypeID)
      .input('SerialNumber', data.SerialNumber || null)
      .input('AssetTag', data.AssetTag || null)
      .input('Notes', data.Notes || null)
      .input('CreatedAt', new Date())
      .input('UpdatedAt', new Date())
      .input('PurchaseDate', data.PurchaseDate || null)
      .input('LocationID', data.LocationID || null)
      .input('Supplier', data.Supplier || null)
      .input('InventoryEntryDate', data.InventoryEntryDate || new Date)
      .query(`       
        INSERT INTO Devices (DeviceCode, DeviceName, DeviceTypeID, SerialNumber, AssetTag, Notes, CreatedAt, UpdatedAt, PurchaseDate, LocationID, Supplier, InventoryEntryDate)
        OUTPUT INSERTED.*
        VALUES (@DeviceCode, @DeviceName, @DeviceTypeID, @SerialNumber, @AssetTag, @Notes, @CreatedAt, @UpdatedAt, @PurchaseDate, @LocationID, @Supplier, @InventoryEntryDate)

      `);
    return new Device(result.recordset[0]);
  }

  async update(DeviceId, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', DeviceId)
      .input('DeviceCode', data.DeviceCode)
      .input('DeviceName', data.DeviceName)
      .input('DeviceTypeID', data.DeviceTypeID)
      .input('SerialNumber', data.SerialNumber || null)
      .input('AssetTag', data.AssetTag || null)
      .input('Notes', data.Notes || null)
      .input('CreatedAt', data.CreatedAt)
      .input('UpdatedAt', new Date())
      .input('PurchaseDate', data.PurchaseDate || null)
      .input('LocationID', data.LocationID || null)
      .input('Supplier', data.Supplier || null)
      .input('InventoryEntryDate', data.InventoryEntryDate || null)
      .query(`
        UPDATE Devices
        SET DeviceCode = @DeviceCode,
            DeviceName = @DeviceName,
            DeviceTypeID = @DeviceTypeID,
            SerialNumber = @SerialNumber,
            AssetTag = @AssetTag,
            Notes = @Notes,
            CreatedAt = @CreatedAt,
            UpdatedAt = @UpdatedAt,
            PurchaseDate = @PurchaseDate,
            LocationID = @LocationID,
            Supplier = @Supplier,
            InventoryEntryDate = @InventoryEntryDate
        OUTPUT INSERTED.*
        WHERE DeviceID = @DeviceID
      `);
    return new Device(result.recordset[0]);
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('DeviceID', id)
      .query(`
      DELETE FROM Devices WHERE DeviceID = @DeviceID;
    `);
    return { message: 'Device deleted successfully', DeviceID: id };
  }

}

module.exports = new DeviceRepository();
