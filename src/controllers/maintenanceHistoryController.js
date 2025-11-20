const MaintenanceHistoryService = require('../Services/maintenanceHistoryService')

class MaintenanceHistoryController {
    async getAll(req, res) {
        try {
            const schedules = await MaintenanceHistoryService.getAll()
            res.json(schedules)
        } catch (err) {
            res.status(500).json({ error: 'Internal Server Error' })
        }
    };
    async getByDeviceId(req, res) {
        try {
            const data = await MaintenanceHistoryService.getByDeviceId(req.params.deviceId)
            res.json(data)
        } catch (err) {
            res.status(500).json({ error: 'Internal Server Error' })
        }
    };
    async create(req, res) {
        try {
            const result = await MaintenanceHistoryService.create(req.body);
            res.json(result);
        } catch (err) {
            console.error('❌ Lỗi khi tạo MaintenanceHistory:', err);
            res.status(500).json({ error: 'Lỗi khi tạo MaintenanceHistory' });
        }
    };
    async update(req, res) {
        try {
            const updated = await MaintenanceHistoryService.update(req.params.deviceId, req.body)
            res.json(updated)
        } catch (err) {
            res.status(500).json({
                message: "❌ Lỗi khi cập nhật MaintenanceHistory",
                error: err.message
            })
        }
    }
    async updatenext(req, res) {
        try {
            const updated = await MaintenanceHistoryService.updatenext(req.params.deviceId, req.body)
            res.json(updated)
        } catch (err) {
            res.status(500).json({
                message: "❌ Lỗi khi cập nhật MaintenanceHistory",
                error: err.message
            })
        }
    }
}
module.exports = new MaintenanceHistoryController()