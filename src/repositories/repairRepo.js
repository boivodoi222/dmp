const DeviceRepair = require('../models/DeviceRepairModel');
const { poolPromise } = require('../config/db')

class RepairRepository {
    async getAll() {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM Repairs');
        return result.recordset.map(row => new DeviceRepair(row));
    }

    async getById(id) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('RepairID', id)
            .query('SELECT * FROM Repairs WHERE RepairID = @RepairID');
        return new DeviceRepair(result.recordset[0]);
    }
    async create(data) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('DeviceID', data.DeviceID)
            .input('ReportedBy', data.ReportedBy)
            .input('AssignedTo', data.AssignedTo || null)
            .input('IssueDescription', data.IssueDescription)
            .input('RepairStartDate', data.RepairStartDate || new Date())
            .input('RepairEndDate', data.RepairEndDate || null)
            .input('RepairCost', data.RepairCost || null)
            .input('Notes', data.Notes || null)
            .query(`
                INSERT INTO Repairs (DeviceID, ReportedBy, AssignedTo, IssueDescription, RepairStartDate, RepairEndDate, RepairCost, Notes)
                OUTPUT INSERTED.*
                VALUES (@DeviceID, @ReportedBy, @AssignedTo, @IssueDescription, @RepairStartDate, @RepairEndDate, @RepairCost, @Notes)
            `);
        return new DeviceRepair(result.recordset[0]);
    }
    async update(id, data) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('RepairID', id)
            .input('DeviceID', data.DeviceID)
            .input('ReportedBy', data.ReportedBy)
            .input('AssignedTo', data.AssignedTo || null)
            .input('IssueDescription', data.IssueDescription)
            .input('RepairStartDate', data.RepairStartDate || null)
            .input('RepairEndDate', data.RepairEndDate || null)
            .input('RepairCost', data.RepairCost || null)
            .input('Notes', data.Notes || null)
            .query(`
                UPDATE Repairs
                SET DeviceID = @DeviceID,
                    ReportedBy = @ReportedBy,
                    AssignedTo = @AssignedTo,
                    IssueDescription = @IssueDescription,
                    RepairStartDate = @RepairStartDate,
                    RepairEndDate = @RepairEndDate,
                    RepairCost = @RepairCost,
                    Notes = @Notes
                OUTPUT INSERTED.*
                WHERE RepairID = @RepairID
            `);
        return new DeviceRepair(result.recordset[0]);
    }
    async deleteById(id) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('RepairID', id)
            .query('DELETE FROM Repairs WHERE RepairID = @RepairID');
        return { success: true };
    }
}
module.exports = new RepairRepository();