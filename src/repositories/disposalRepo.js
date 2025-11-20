const { poolPromise } = require('../config/db');
const DeviceDisposal = require('../models/deviceDisposalsModel');

class DisposalRepository {
    async createDisposal(disposal) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('DeviceID', disposal.DeviceID)
            .input('DisposalDate', disposal.DisposalDate)
            .input('Reason', disposal.Reason)
            .input('RemainingValue', disposal.RemainingValue)

            .query(`
                INSERT INTO DeviceDisposals (DeviceID, DisposalDate, Reason, RemainingValue)
                OUTPUT INSERTED.*
                VALUES (@DeviceID, @DisposalDate, @Reason, @RemainingValue)
            `);
        return new DeviceDisposal(result.recordset[0]);
    }
    async getDisposalById(id) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('DisposalID', id)
            .query('SELECT * FROM DeviceDisposals WHERE DisposalID = @DisposalID');
        if (result.recordset.length === 0) return null;
        return new DeviceDisposal(result.recordset[0]);
    }
    async getAllDisposals() {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM DeviceDisposals');
        return result.recordset.map(row => new DeviceDisposal(row));
    }
    async updateDisposal(id, disposal) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('DisposalID', id)
            .input('ApprovedBy', disposal.ApprovedBy)
            .input('Notes', disposal.Notes)
            .query(`
                UPDATE DeviceDisposals
                SET 
                    ApprovedBy = @ApprovedBy,
                    Notes = @Notes
                OUTPUT INSERTED.*
                WHERE DisposalID = @DisposalID
            `);
        if (result.recordset.length === 0) return null;
        return new DeviceDisposal(result.recordset[0]);
    }
    async deleteDisposal(id) {
        const pool = await poolPromise;
        const result = await pool.request()
            .input('DisposalID', id)
            .query('DELETE FROM DeviceDisposals WHERE DisposalID = @DisposalID');
        return result.rowsAffected[0] > 0;
    }
}
module.exports = new DisposalRepository();