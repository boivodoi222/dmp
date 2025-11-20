const RequestService = require('../Services/requestService');
const RequestController = {
    // Request CRUD Operations
    async getAllRequest(req, res) {
        const data = await RequestService.getAllRequest();
        res.status(200).json(data);
    },

    async getRequestById(req, res) {
        const { id } = req.params;
        const data = await RequestService.getRequestById(id);
        if (!data) {
            return res.status(404).json({ message: 'Request not found' });
        }
        res.status(200).json(data);
    },

    async createRequest(req, res) {
        try {
            const { request = {}, alert = {} } = req.body;
            const newRequest = await RequestService.createRequest(request, alert);
            res.status(201).json(newRequest);
        } catch (error) {
            console.error('Error creating new inventory entry:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    },

    async updateRequest(req, res) {
        const { id } = req.params;
        const updated = await RequestService.updateRequest(id, req.body);
        if (!updated) {
            return res.status(404).json({ message: 'Request not found' });
        }
        res.status(200).json(updated);
    },

    async deleteRequest(req, res) {
        const { id } = req.params;
        const result = await RequestService.deleteRequest(id);
        if (!result) {
            return res.status(404).json({ message: 'Request not found' });
        }
        res.status(200).json({ message: 'Request deleted successfully' });
    },
    // Request Type CRUD Operations
    async getAllRequestType(req, res) {
        const data = await RequestService.getAllRequestType();
        res.status(200).json(data);
    },

    async getRequestTypeById(req, res) {
        const { id } = req.params;
        const data = await RequestService.getRequestTypeById(id);
        if (!data) {
            return res.status(404).json({ message: 'Request Type not found' });
        }
        res.status(200).json(data);
    },

    async createRequestType(req, res) {
        const created = await RequestService.createRequestType(req.body);
        res.status(201).json(created);
    },

    async updateRequestType(req, res) {
        const { id } = req.params;
        const updated = await RequestService.updateRequestType(id, req.body);
        if (!updated) {
            return res.status(404).json({ message: 'Request Type not found' });
        }
        res.status(200).json(updated);
    },

    async deleteRequestTypeById(req, res) {
        const { id } = req.params;
        const result = await RequestService.deleteRequestTypeById(id);
        if (!result) {
            return res.status(404).json({ message: 'Request Type not found' });
        }
        res.status(200).json({ message: 'Request Type deleted successfully' });
    }
};

module.exports = RequestController;