const RepairRepository = require('../repositories/repairRepo');
const DeviceStatusHistoryRepository = require('../repositories/deviceStatusHistoryRepo');
class RepairServices {
    async createRepairRecord() {
        try {
            const newRepair = await RepairRepository.create();
            const newStatus = await DeviceStatusHistoryRepository.create({
                DeviceID: newRepair.DeviceID,
                StatusID: 3,
                ChangedAt: new Date(),
                ChangedBy: "System",
                Notes: 'Status updated to Under Repair upon repair record creation',
            });
            return {
                repair: newRepair,
                status: newStatus
            };
        } catch (error) {
            throw new Error('Error creating repair record: ' + error.message);
        }
    }
    async getAllRepairs() {
        return await RepairRepository.getAll();
    }
    async getRepairById(id) {
        return await RepairRepository.getById(id);
    }
    async updateRepair(id, data) {
        return await RepairRepository.update(id, data);
    }
    async deleteRepair(id){
        return await RepairRepository.deleteById(id);
    }
}

module.exports = new RepairServices();