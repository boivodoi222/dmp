const DisposalRepository = require('../repositories/disposalRepo');
const DeviceStatusHistoryRepository = require('../repositories/deviceStatusHistoryRepo');
class DisposalServices {
    async createDisposal(disposal) {
        const newdisposal = await DisposalRepository.createDisposal(disposal);
        const newStatus = await DeviceStatusHistoryRepository.create({
            DeviceID: newdisposal.DeviceID,
            StatusID: 11, // chờ thanh lý
            ChangedAt: new Date(),
            ChangedBy: 'System',
            Notes: 'chờ thanh lý',
        });
        return {disposal, newStatus}
    }
    async getDisposalById(id) {
        return await DisposalRepository.getDisposalById(id);
    }
    async getAllDisposals() {
        return await DisposalRepository.getAllDisposals();
    }
    async updateDisposal(id, disposal) {
        return await DisposalRepository.updateDisposal(id, disposal);
    }
    async deleteDisposal(id) {
        return await DisposalRepository.deleteDisposal(id);
    }
}
module.exports = new DisposalServices();