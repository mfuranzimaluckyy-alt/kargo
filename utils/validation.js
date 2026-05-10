/**
 * SIMPLE VALIDATION FUNCTIONS (without Joi)
 */

/**
 * REGISTER VALIDATION
 */
export const validateRegister = (req, res, next) => {
  const { name, email, password, role, phoneNumber } = req.body;

  if (!name || name.length < 2 || name.length > 50) {
    return res.status(400).json({ message: "Name must be 2-50 characters" });
  }

  if (!email || !email.includes("@")) {
    return res.status(400).json({ message: "Valid email required" });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  if (role && !["manager", "driver", "customer"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  next();
};

/**
 * LOGIN VALIDATION
 */
export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  next();
};

/**
 * CREATE SHIPMENT VALIDATION
 */
export const validateCreateShipment = (req, res, next) => {
  const { currentLocation } = req.body;

  if (currentLocation) {
    const { lat, lng, address } = currentLocation;
    if (typeof lat !== "number" || typeof lng !== "number" || !address) {
      return res.status(400).json({ message: "Invalid currentLocation" });
    }
  }

  next();
};

/**
 * ASSIGN DRIVER VALIDATION
 */
export const validateAssignDriver = (req, res, next) => {
  const { driverId } = req.body;

  if (!driverId) {
    return res.status(400).json({ message: "Driver ID required" });
  }

  next();
};

/**
 * UPDATE STATUS VALIDATION
 */
export const validateUpdateStatus = (req, res, next) => {
  const { status } = req.body;

  const validStatuses = ["In Stock", "Dispatched", "In Transit", "Out for Delivery", "Delivered"];

  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  next();
};