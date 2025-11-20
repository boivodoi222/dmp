const UserServices = require('../Services/userService');

const UserController = {
  async getAll(req, res) {
    const users = await UserServices.getAll();
    res.json(users);
  },

  async getById(req, res) {
    const user = await UserServices.getById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  },

  async create(req, res) {
    const createdUser = await UserServices.create(req.body);
    res.status(201).json(createdUser);
  },

  async update(req, res) {
    const updatedUser = await UserServices.update(req.params.id, req.body);
    res.json(updatedUser);
  },

  async delete(req, res) {
    const result = await UserServices.delete(req.params.id);
    res.json(result);
  },

  async register(req, res) {
    try {
      const user = await UserServices.register(req.body);
      return res.status(201).json(user);
    } catch (err) {
      return res.status(400).json({ error: err.message || 'Registration failed' });
    }
  },

  async login(req, res) {
    try {
      const { username, password } = req.body;
      if (!username || !password) return res.status(400).json({ message: 'username and password required' });

      const result = await UserServices.login(username, password);
      return res.json(result);
    } catch (err) {
      return res.status(401).json({ error: err.message || 'Authentication failed' });
    }
  }
};

module.exports = UserController;
