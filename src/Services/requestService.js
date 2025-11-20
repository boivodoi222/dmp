const RequestRepository = require('../repositories/request');
const RequestTypeRepository = require('../repositories/requestTypeRepo');
const DeviceAlertRepository = require('../repositories/deviceAlertRepo');
class RequestServices {
    async getAllRequest() {
        return await RequestRepository.getAll();
    }
    async getRequestById(id) {
        return await RequestRepository.getById(id);
    }
    async createRequest(data) {
        const newRequest = await RequestRepository.create(data);

        const newAlert = await DeviceAlertRepository.create({
            AlertType: "đề xuất",
            Message: data.Message || `Đề xuất loại: ${newRequest.RequestTypeID}, yêu cầu ${newRequest.Description} của UserID ${newRequest.RequestedBy}`,
            Severity: data.Severity || "Medium",
            DetectedAt: new Date(),
            IsResolved: 0,
        });
        return {
            request: newRequest,
            alert: newAlert
        };
    }

    async updateRequest(id, data) {
        return await RequestRepository.update(id, data);
    }
    async deleteRequest(id){
        return await RequestRepository.deleteById(id);
    }

    async getAllRequestType() {
        return await RequestTypeRepository.getAll();
    }
    async getRequestTypeById(id) {
        return await RequestTypeRepository.getById(id);
    }
    async createRequestType(data) {
        return await RequestTypeRepository.create(data);
    }
    async updateRequestType(id, data) {
        return await RequestTypeRepository.update(id, data);
    }
    async deleteRequestTypeById(id) {
        return await RequestTypeRepository.delete(id);
    }
}
module.exports = new RequestServices();