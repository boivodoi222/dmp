const InventoryEntryService = require('../Services/inventoryEntry');

class InventoryEntryController {
    async getAllDevices(req, res) {
        try {
            const devices = await InventoryEntryService.getAllDevices();
            res.json(devices);
        } catch (error) {
            console.error('Error fetching devices:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    async createNewInventory(req, res) {
        try {
            const { device ={}, warranty={}, status ={}} = req.body;
            const newInventory = await InventoryEntryService.createNewInventory(device, warranty, status);
            res.status(201).json(newInventory);
        } catch (error) {
            console.error('Error creating new inventory entry:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
    async updateInventory(req, res) {
        try {
            const deviceId = req.params.id;
            const { deviceData, warrantyData } = req.body;
            const updatedInventory = await InventoryEntryService.updateInventory(deviceId, deviceData, warrantyData);
            res.json(updatedInventory);
        } catch (error) {
            console.error('Error updating inventory entry:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
    async getInventoryById(req, res) {
        try {
            const deviceId = req.params.id;
            const inventory = await InventoryEntryService.getInventoryById(deviceId);
            if (!inventory) {
                return res.status(404).json({ message: 'Inventory entry not found' });
            }
            res.json(inventory);
        } catch (error) {
            console.error('Error retrieving inventory entry:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
    async deleteInventory(req, res) {
        try {
            const deviceId = req.params.id;
            await InventoryEntryService.deleteInventory(deviceId);
            res.status(204).send();
        } catch (error) {
            console.error('Error deleting inventory entry:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}

module.exports = new InventoryEntryController();