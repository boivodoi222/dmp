const LocationService = require('../Services/locationService');

class LocationController {
  async getAll(req, res) {
    try {
      const list = await LocationService.getAll();
      res.json(list);
    } catch (err) {
      res.status(500).json({ message: 'Server error' });
    }
  }

  async getById(req, res) {
    try {
      const item = await LocationService.getById(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found' });
      res.json(item);
    } catch (err) {
      res.status(500).json({ message: 'Server error' });
    }
  }

  async create(req, res) {
    try {
      const created = await LocationService.create(req.body);
      res.status(201).json(created);
    } catch (err) {
      res.status(500).json({ message: 'Creation failed' });
    }
  }

  async update(req, res) {
    try {
      const updated = await LocationService.update(req.params.id, req.body);
      res.json(updated);
    } catch (err) {
      res.status(500).json({ message: 'Update failed' });
    }
  }

  async delete(req, res) {
    try {
      const result = await LocationService.delete(req.params.id);
      res.json(result);
    } catch (err) {
      res.status(500).json({ message: 'Deletion failed' });
    }
  }
}

module.exports = new LocationController();
