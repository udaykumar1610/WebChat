const admin = async (req, res, next) => {
  try {
    if (req.user && req.user.role === "admin") {
      return next();
    } else {
      return res
        .status(403)
        .json({ status: false, message: "Access Denied: Admin Only" });
    }
  } catch (error) {
    return res
      .status(500)
      .json({ status: false, message: "Internal Server Error" });
  }
};

module.exports = admin;
