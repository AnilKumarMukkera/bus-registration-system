module.exports = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
    return res.status(403).json("Admin access only");
  }
  next();
};