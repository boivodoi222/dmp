const { poolPromise } = require('../config/db');
const Request = require('../models/RequestModel');

class RequestRepository {
  async getAll() {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Requests');
    return result.recordset.map(row => new Request(row));
  }
  async getById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('RequestID', id)
      .query(`
        SELECT 
          r.RequestID,
          r.RequestedBy,
          r.Description,
          r.RequestDate,
          r.Status,
          u.FullName AS RequestedBy,
          rt.RequestTypeName
      FROM Requests r
      LEFT JOIN RequestType rt ON r.RequestTypeID = rt.RequestTypeID
      LEFT JOIN Users u ON r.RequestedBy = u.UserID
      WHERE r.RequestID = @RequestID

`);
    return new Request(result.recordset[0]);
  }
  async create(data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('RequestTypeID', data.RequestTypeID)
      .input('RequestedBy', data.RequestedBy)
      .input('Description', data.Description)
      .input('RequestDate', data.RequestDate || new Date())
      .input('Status', data.Status || "Chờ")
      .query(`
          INSERT INTO Requests (RequestTypeID, RequestedBy, Description, RequestDate, Status)
          OUTPUT INSERTED.*
          VALUES (@RequestTypeID, @RequestedBy, @Description, @RequestDate, @Status)
        `);
    return new Request(result.recordset[0]);
  }
  async update(id, data) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('RequestID', id)
      .input('ApprovedBy', data.ApprovedBy)
      .input('ApprovedDate', data.ApprovedDate || new Date())
      .input('Status', data.Status)
      .query(`
          UPDATE Requests
          SET 
          ApprovedBy = @ApprovedBy, 
          ApprovedDate = @ApprovedDate, 
          Status = @Status
          OUTPUT INSERTED.*
          WHERE RequestID = @RequestID
        `);
    return new Request(result.recordset[0]);
  }

  async deleteById(id) {
    const pool = await poolPromise;
    const result = await pool.request()
      .input('RequestID', id)
      .query('DELETE FROM Requests WHERE RequestID = @RequestID');
    return result.rowsAffected[0] > 0;
  }
};
module.exports = new RequestRepository;