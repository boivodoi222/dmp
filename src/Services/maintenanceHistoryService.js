const MaintenanceHistoryRepository = require('../repositories/maintenanceHistoryRepo')


class MaintenanceHistoryServices {
    async getAll() {
        return await MaintenanceHistoryRepository.getAll()
    }

    async getByDeviceId(deviceId) {
        return await MaintenanceHistoryRepository.getByDeviceId(deviceId)
    }

    async create(data) {
        return await MaintenanceHistoryRepository.create(data)
    }

    async update(deviceId, data) {
        return await MaintenanceHistoryRepository.update(deviceId, data);
    }
    async updatenext(deviceId, data) {
        return await MaintenanceHistoryRepository.updatenext(deviceId, data);
    }
}

module.exports = new MaintenanceHistoryServices()
