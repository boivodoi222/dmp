const {poolPromise} = require('../config/db');
class ReportRepository {
    async getSystemSummary() {
        const pool = await poolPromise;

        const totalResult = await pool.request().query(`SELECT COUNT(*) AS total FROM Devices`);
        const totalDevices = totalResult.recordset[0].total;

        const statusResult = await pool.request().query(`
      SELECT d.DeviceID, d.DeviceName, ISNULL(dsh.StatusID, 0) AS StatusID
      FROM Devices d
      LEFT JOIN (
      SELECT DeviceID, StatusID
      FROM (
        SELECT DeviceID, StatusID,
          ROW_NUMBER() OVER (PARTITION BY DeviceID ORDER BY StatusHistoryID DESC) AS rn
        FROM DeviceStatusHistory
        ) t
         WHERE rn = 1
        ) dsh ON d.DeviceID = dsh.DeviceID
        `);

        return { totalDevices, statuses: statusResult.recordset };
    }
    // Tổng hợp dữ liệu hệ thống
    async getSystemOverview() {
        const pool = await poolPromise;
        const query = `
        SELECT
            (SELECT COUNT(*) FROM Devices) AS TotalDevices,
            (SELECT COUNT(*) FROM Users) AS TotalUsers,
            (SELECT COUNT(*) FROM DeviceAlerts) AS TotalAlerts,
            (SELECT COUNT(*) FROM Requests) AS TotalRequests;
    `;
        const result = await pool.request().query(query);
        return result.recordset[0];
    }

    // thống kê thiết bị theo loại
    async getDeviceByType() {
        const pool = await poolPromise;
        const query = `
        SELECT dt.TypeName, COUNT(*) AS TotalDevices
        FROM Devices d
        JOIN DeviceTypes dt ON d.DeviceTypeID = dt.DeviceTypeID
        GROUP BY dt.TypeName;
    `;
        const result = await pool.request().query(query);
        return result.recordset;
    }

    // thống kê thình trạng thiết bị
    async getDeviceStatusStatistic() {
        const pool = await poolPromise;
        const query = `
        WITH LatestStatus AS (
            SELECT 
                dsh.DeviceID, 
                ds.StatusName,
                ROW_NUMBER() OVER (PARTITION BY dsh.DeviceID ORDER BY dsh.ChangedAt DESC) AS rn
            FROM DeviceStatusHistory dsh
            JOIN DeviceStatuses ds ON dsh.StatusID = ds.StatusID
        )
        SELECT StatusName, COUNT(*) AS DeviceCount
        FROM LatestStatus
        WHERE rn = 1
        GROUP BY StatusName;
    `;
        const result = await pool.request().query(query);
        return result.recordset;
    }
    // thống kê mức độ cảnh báo
    async getAlertSummary() {
        const pool = await poolPromise;
        const query = `
        SELECT 
            AlertType,
            Severity,
            COUNT(*) AS Total
        FROM DeviceAlerts
        GROUP BY AlertType, Severity;
    `;
        const result = await pool.request().query(query);
        return result.recordset;
    }



}
module.exports = new ReportRepository();
