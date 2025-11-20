const DisposalService = require('../Services/disposalService');

class DisposalController {
    async getAllDisposals(req, res) {
        const data = await DisposalService.getAllDisposals();
        res.status(200).json(data);
    }
    async getDisposalDetailsById(req, res) {
        const { id } = req.params;
        // Giả sử có DisposalService để lấy chi tiết thanh lý
        const data = await DisposalService.getDisposalById(id);
        if (!data) {
            return res.status(404).json({ message: 'Disposal details not found' });
        }
        res.status(200).json(data);
    }

    async createDisposal(req, res) {
        const created = await DisposalService.createDisposal(req.body);
        res.status(201).json(created);
    }
    async updateDisposal(req, res) {
        const { id } = req.params;
        const updated = await DisposalService.updateDisposal(id, req.body);
        if (!updated) {
            return res.status(404).json({ message: 'Disposal record not found' });
        }
        res.status(200).json(updated);
    }
    async deleteDisposalRecord(req, res) {
        const { id } = req.params;
        const result = await DisposalService.deleteDisposal(id);
        if (!result) {
            return res.status(404).json({ message: 'Disposal record not found' });
        }
        res.status(200).json({ message: 'Disposal record deleted successfully' });
    }
}
module.exports = new DisposalController();