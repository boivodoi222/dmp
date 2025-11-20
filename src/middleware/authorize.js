function authorize(roles = []) {
  // roles có thể là string hoặc array
  if (typeof roles === 'string') {
    roles = [roles];
  }

  return (req, res, next) => {
    const user = req.user; // req.user được gán từ authenticate.js

    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const userRole = (user.role || '').trim().toLowerCase();
    const normalizedRoles = roles.map(r => r.toLowerCase());

    // Nếu có danh sách roles và role người dùng không nằm trong đó
    if (normalizedRoles.length && !normalizedRoles.includes(userRole)) {
      return res.status(403).json({ message: 'Forbidden: insufficient role' });
    }

    next();
  };
}

module.exports = authorize;
