const { poolPromise } = require('../config/db');
const WarrantyInfo = require('../models/warrantyInfoModel');
class WarrantyInfoRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM WarrantyInfo');
    return result.recordset;
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('WarrantyID', id)
      .query('SELECT * FROM WarrantyInfo WHERE WarrantyID = @WarrantyID');
    return result.recordset[0] || null;
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('DeviceID', data.DeviceID)
      .input('PurchaseDate', data.PurchaseDate)
      .input('WarrantyExpiryDate', data.WarrantyExpiryDate)
      .input('WarrantyProvider', data.WarrantyProvider)
      .input('Notes', data.Notes)
      .query(`
        INSERT INTO WarrantyInfo (DeviceID, PurchaseDate, WarrantyExpiryDate, WarrantyProvider, Notes)
        OUTPUT INSERTED.*
        VALUES (@DeviceID, @PurchaseDate, @WarrantyExpiryDate, @WarrantyProvider, @Notes)
      `);
    return new WarrantyInfo(result.recordset[0]);
  }

  async update(DeviceId, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('WarrantyID', DeviceId)
      .input('DeviceID', data.DeviceID)
      .input('PurchaseDate', data.PurchaseDate)
      .input('WarrantyExpiryDate', data.WarrantyExpiryDate)
      .input('WarrantyProvider', data.WarrantyProvider)
      .input('Notes', data.Notes)
      .query(`
        UPDATE WarrantyInfo SET
          DeviceID = @DeviceID,
          PurchaseDate = @PurchaseDate,
          WarrantyExpiryDate = @WarrantyExpiryDate,
          WarrantyProvider = @WarrantyProvider,
          Notes = @Notes
        WHERE WarrantyID = @WarrantyID;

        SELECT * FROM WarrantyInfo WHERE WarrantyID = @WarrantyID;
      `);
    return result.recordset[0];
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('WarrantyID', id)
      .query('DELETE FROM WarrantyInfo WHERE WarrantyID = @WarrantyID');
    return { deleted: true, WarrantyID: id };
  }
};

module.exports = new WarrantyInfoRepository();
