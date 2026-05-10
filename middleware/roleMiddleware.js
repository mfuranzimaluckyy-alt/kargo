export const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // 🧠 safety check: make sure user exists
      if (!req.user) {
        return res.status(401).json({
          message: "Not authorized: no user found",
        });
      }

      const userRole = req.user.role;

      // 🧠 check role permission
      if (!allowedRoles.includes(userRole)) {
        return res.status(403).json({
          message: "Forbidden: You do not have permission",
        });
      }

      next();
    } catch (error) {
      console.log("Role middleware error:", error);

      return res.status(500).json({
        message: "Role check failed",
      });
    }
  };
};