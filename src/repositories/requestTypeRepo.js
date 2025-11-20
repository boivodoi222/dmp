const { poolPromise } = require('../config/db');
const RequestType = require('../models/RequestTypeModel');

class RequestTypeRepository {
    async getAll() {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM RequestType');
        return result.recordset.map(row => new RequestType(row));
    }
    async getById(id) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('RequestTypeID', id)
            .query('SELECT * FROM RequestType WHERE RequestTypeID = @RequestTypeID');
        return new RequestType(result.recordset[0]);
    }
    async create(data) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('RequestTypename', data.RequestTypename)
            .input('Description', data.Description)
            .query(`
          INSERT INTO RequestType (RequestTypename, Description)
          OUTPUT INSERTED.*
          VALUES (@RequestTypename, @Description)
        `);
        return new RequestType(result.recordset[0]);
    }
    async update(id, data) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('RequestTypeID', id)
            .input('RequestTypename', data.RequestTypename)
            .input('Description', data.Description)
            .query(`
          UPDATE RequestType
          SET RequestTypename = @RequestTypename,
              Description = @Description
          OUTPUT INSERTED.*
          WHERE RequestTypeID = @RequestTypeID
        `);
        return new RequestType(result.recordset[0]);
    }
    async delete(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('RequestTypeID', id)
      .query('DELETE FROM RequestType WHERE RequestTypeID = @RequestTypeID');
    return result.rowsAffected[0] > 0;
  }
}
module.exports = new RequestTypeRepository;