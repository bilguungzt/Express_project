const checkRole = (role) => (req, res, next) => {
  const userRole = req.headers['x-role'];
  
  if (!userRole || userRole.toUpperCase() !== role) {
    return res.status(403).json({ message: 'Access denied' });
  }
  
  next();
};

module.exports = checkRole;
