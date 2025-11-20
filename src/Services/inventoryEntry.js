const DeviceRepository = require('../repositories/deviceRepo')
const WarrantyInfoRepository = require('../repositories/warrantyInfoRepo');
const DeviceStatusHistoryRepository = require('../repositories/deviceStatusHistoryRepo');

class InventoryEntryServices {

    async getAllDevices() {
        return await DeviceRepository.getAll();
    }

    async createNewInventory(deviceData, warrantyData, deviceStatusData) {
        try {
            const newDevice = await DeviceRepository.create(deviceData);
            warrantyData.DeviceID = newDevice.DeviceID;
            const newWarranty = await WarrantyInfoRepository.create(warrantyData);
            const newStatus = await DeviceStatusHistoryRepository.create({
                DeviceID: newDevice.DeviceID,
                StatusID: 3,
                ChangedAt: deviceStatusData.ChangedAt || new Date().toISOString(),
                ChangedBy: "System",
                Notes: deviceStatusData.Notes || 'Initial status upon inventory entry',
            });
            return {
                device: newDevice,
                warranty: newWarranty,
                status: newStatus
            };

        }
        catch (error) {
            throw new Error('Error creating inventory entry: ' + error.message);
        }

    }

    async updateInventory(deviceId, deviceData, warrantyData) {
        try {
            const updatedDevice = await DeviceRepository.update(deviceId, deviceData);
            const updatedWarranty = await WarrantyInfoRepository.update(deviceId, warrantyData);
            return {
                device: updatedDevice,
                warranty: updatedWarranty
            };
        } catch (error) {
            throw new Error('Error updating inventory entry: ' + error.message);
        }
    }

    async getInventoryById(deviceId) {
        try {
            const device = await DeviceRepository.getById(deviceId);
            if (!device) {  
                return null;
            }
            const warranty = await WarrantyInfoRepository.getById(deviceId);
            return {
                device,
                warranty
            };
        } catch (error) {
            throw new Error('Error retrieving inventory entry: ' + error.message);
        }
    }
    
    async deleteInventoryById(deviceId) {
        try {
            await WarrantyInfoRepository.delete(deviceId);
            await DeviceRepository.delete(deviceId);
            return true;
        } catch (error) {
            throw new Error('Error deleting inventory entry: ' + error.message);
        }
    }
}
module.exports = new InventoryEntryServices();