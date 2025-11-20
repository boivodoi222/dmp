const DetailService = require('../Services/detailService');

class DetailController  {
  // Computer Detail CRUD Operations
  async getAllComputerDetail(req, res) {
    const data = await DetailService.getAllComputerDetail();
    res.status(200).json(data);
  }

  async getByIdComputerDetail(req, res) {
    const { id } = req.params;
    const data = await DetailService.getComputerDetailById(id);

    if (!data) {
      return res.status(404).json({ message: 'Computer detail not found' });
    }

    res.status(200).json(data);
  }

  async createComputerDetail(req, res) {
    const created = await DetailService.createComputerDetail(req.body);
    res.status(201).json(created);
  }

  async updateComputerDetail(req, res) {
    const { id } = req.params;
    const updated = await DetailService.updateComputerDetail(id, req.body);

    if (!updated) {
      return res.status(404).json({ message: 'Computer detail not found' });
    }

    res.status(200).json(updated);
  }

  async deleteComputerDetail(req, res) {
    const { id } = req.params;
    const result = await DetailService.deleteComputerDetail(id);

    if (!result) {
      return res.status(404).json({ message: 'Computer detail not found' });
    }

    res.status(200).json({ message: 'Deleted successfully' });
  }
// Device Monitoring CRUD Operations
  async getAllDeviceMonitoring(req, res) {
    const data = await DetailService.getAllDeviceMonitoring();
    res.status(200).json(data);
  }

  async getByIdDeviceMonitoring(req, res) {
    const { id } = req.params;
    const data = await DetailService.getByIdDeviceMonitoring(id);

    if (!data) {
      return res.status(404).json({ message: 'Device monitoring not found' });
    }

    res.status(200).json(data);
  }

  async createDeviceMonitoring(req, res) {
    const created = await DetailService.createDeviceMonitoring(req.body);
    res.status(201).json(created);
  }
  
  async updateDeviceMonitoring(req, res) {
    const { id } = req.params;
    const updated = await DetailService.updateDeviceMonitoring(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Device monitoring not found' });
    }
    res.status(200).json(updated);
  }
  
  async deleteDeviceMonitoring(req, res) {
    const { id } = req.params;
    const result = await DetailService.deleteDeviceMonitoring(id);
    if (!result) {
      return res.status(404).json({ message: 'Device monitoring not found' });
    }
    res.status(200).json({ message: 'Deleted successfully' });
  }
  async getByDeviceId(req, res) {
    const { deviceId } = req.params;
    const data = await DetailService.getByDeviceId(deviceId);

    if (!data) {
      return res.status(404).json({ message: 'Device monitoring not found for the given device ID' });
    }

    res.status(200).json(data);
  }
  
  async upsertByDeviceId(req, res) {
    const { deviceId } = req.params;
    const data = await DetailService.upsertByDeviceId(deviceId, req.body);
    res.status(200).json(data);
  }

  // Device Security Status CRUD Operations
  async getAllDeviceSecurityStatus(req, res) {
    const data = await DetailService.getAllDeviceSecurityStatus();
    res.status(200).json(data);
  }

  async getByIdDeviceSecurityStatus(req, res) {
    const { id } = req.params;
    const data = await DetailService.getByIdDeviceSecurityStatus(id);

    if (!data) {
      return res.status(404).json({ message: 'Device security status not found' });
    }

    res.status(200).json(data);
  }
  async createDeviceSecurityStatus(req, res) {
    const created = await DetailService.createDeviceSecurityStatus(req.body);
    res.status(201).json(created);
  }

  async updateDeviceSecurityStatus(req, res) {
    const { id } = req.params;
    const updated = await DetailService.updateDeviceSecurityStatus(id, req.body);

    if (!updated) {
      return res.status(404).json({ message: 'Device security status not found' });
    }

    res.status(200).json(updated);
  }
  async deleteDeviceSecurityStatus(req, res) {
    const { id } = req.params;
    const result = await DetailService.deleteDeviceSecurityStatus(id);

    if (!result) {
      return res.status(404).json({ message: 'Device security status not found' });
    }

    res.status(200).json({ message: 'Deleted successfully' });
  }
  // Installed Software CRUD Operations
  async getAllInstalledSoftware(req, res) {
    const data = await DetailService.getAllInstalledSoftware();
    res.status(200).json(data);
  }
  async getByIdInstalledSoftware(req, res) {
    const { id } = req.params;
    const data = await DetailService.getByIdInstalledSoftware(id);

    if (!data) {
      return res.status(404).json({ message: 'Installed software not found' });
    }

    res.status(200).json(data);
  }

  async createInstalledSoftware(req, res) {
    const created = await DetailService.createInstalledSoftware(req.body);
    res.status(201).json(created);
  }

  async updateInstalledSoftware(req, res) {
    const { id } = req.params;
    const updated = await DetailService.updateInstalledSoftware(id, req.body);

    if (!updated) {
      return res.status(404).json({ message: 'Installed software not found' });
    }

    res.status(200).json(updated);
  }

  async deleteInstalledSoftware(req, res) {
    const { id } = req.params;
    const result = await DetailService.deleteInstalledSoftware(id);

    if (!result) {
      return res.status(404).json({ message: 'Installed software not found' });
    }

    res.status(200).json({ message: 'Deleted successfully' });
  }
  // Network Info CRUD Operations
  async getAllNetworkInfo(req, res) {
    const data = await DetailService.getAllNetworkInfo();
    res.status(200).json(data);
  }
  
  async getByIdNetworkInfo(req, res) {
    const { id } = req.params;
    const data = await DetailService.getByIdNetworkInfo(id);
    if (!data) {
      return res.status(404).json({ message: 'Network info not found' });
    }
    res.status(200).json(data);
  }
  
  async createNetworkInfo(req, res) {
    const created = await DetailService.createNetworkInfo(req.body);
    res.status(201).json(created);
  }
  
  async updateNetworkInfo(req, res) {
    const { id } = req.params;
    const updated = await DetailService.updateNetworkInfo(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Network info not found' });
    }
    res.status(200).json(updated);
  }
  
  async deleteNetworkInfo(req, res) {
    const { id } = req.params;
    const result = await DetailService.deleteNetworkInfo(id);
    if (!result) {
      return res.status(404).json({ message: 'Network info not found' });
    }
    res.status(200).json({ message: 'Deleted successfully' });
  }
  // OS Info CRUD Operations
  async getAllOSInfo(req, res) {
    const data = await DetailService.getAllOSInfo();
    res.status(200).json(data);
  }
  
  async getByIdOSInfo(req, res) {
    const { id } = req.params;
    const data = await DetailService.getByIdOSInfo(id);
    if (!data) {
      return res.status(404).json({ message: 'OS info not found' });
    }
    res.status(200).json(data);
  }
  
  async createOSInfo(req, res) {
    const created = await DetailService.createOSInfo(req.body);
    res.status(201).json(created);
  }
  async updateOSInfo(req, res) {
    const { id } = req.params;
    const updated = await DetailService.updateOSInfo(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'OS info not found' });
    }
    res.status(200).json(updated);
  }
  
  async deleteOSInfo(req, res) {
    const { id } = req.params;
    const result = await DetailService.deleteOSInfo(id);
    if (!result) {
      return res.status(404).json({ message: 'OS info not found' });
    }
    res.status(200).json({ message: 'Deleted successfully' });
  }


}

module.exports = new DetailController;
