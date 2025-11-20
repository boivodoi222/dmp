const { poolPromise } = require('../config/db');
const Location = require('../models/locationModel');

class LocationRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Locations');
    return result.recordset.map(row => new Location(row));
  }

  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('LocationID', id)
      .query('SELECT * FROM Locations WHERE LocationID = @LocationID');
    return new Location(result.recordset[0]);
  }

  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('LocationName', data.LocationName)
      .query(`
        INSERT INTO Locations (LocationName)
        OUTPUT INSERTED.*
        VALUES (@LocationName)
      `);
    return new Location(result.recordset[0]);
  }

  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('LocationID', id)
      .input('LocationName', data.LocationName)
      .query(`
        UPDATE Locations
        SET LocationName = @LocationName
        WHERE LocationID = @LocationID;

        SELECT * FROM Locations WHERE LocationID = @LocationID;
      `);
    return new Location(result.recordset[0]);
  }

  async delete(id) {
    const pool = await poolPromise;
    await pool.request()
      .input('LocationID', id)
      .query('DELETE FROM Locations WHERE LocationID = @LocationID');
    return { message: 'Location deleted', LocationID: id };
  }
}

module.exports = new LocationRepository();
