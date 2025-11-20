const RepairService = require('../Services/repairService');
class RepairController {
    async createRepairRecord(req, res) {
        try {
            const result = await RepairService.createRepairRecord();
            res.status(201).json(result);
        } catch (error) {
            console.error('Error creating repair record:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    async getAllRepairs(req, res) {
        try {
            const repairs = await RepairService.getAllRepairs();
            res.json(repairs);
        } catch (error) {
            console.error('Error fetching repairs:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }   
    async getRepairById(req, res) {
        try {
            const id = req.params.id;
            const repair = await RepairService.getRepairById(id);
            if (!repair) {
                return res.status(404).json({ message: 'Repair record not found' });
            }
            res.json(repair);
        } catch (error) {
            console.error('Error fetching repair record:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    async updateRepair(req, res) {
        try {
            const id = req.params.id;
            const data = req.body;
            const updatedRepair = await RepairService.updateRepair(id, data);
            res.json(updatedRepair);
        } catch (error) {
            console.error('Error updating repair record:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
        async deleteRepair(req, res) {
            const { id } = req.params;
            const result = await RepairService.deleteRepair(id);
            if (!result) {
                return res.status(404).json({ message: 'Disposal record not found' });
            }
            res.status(200).json({ message: 'Disposal record deleted successfully' });
        }
}
module.exports = new RepairController();