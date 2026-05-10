import express from "express";
import { Shipment } from "../models/Shipment.js";
import { User } from "../models/User.js";
import { protect } from "../middleware/authMiddleware.js";
import { checkRole } from "../middleware/roleMiddleware.js";
import { validateCreateShipment, validateAssignDriver } from "../utils/validation.js";

const router = express.Router();

// All routes require authentication and manager role
router.use(protect);
router.use(checkRole("manager"));

/**
 * POST /api/admin/shipments - Create a new shipment
 */
router.post("/shipments", validateCreateShipment, async (req, res, next) => {
  try {
    const shipment = await Shipment.create({
      ...req.body,
      status: "In Stock",
      history: [
        {
          status: "In Stock",
          location: req.body.currentLocation || {
            lat: 0,
            lng: 0,
            address: "Warehouse",
          },
          time: new Date(),
        },
      ],
    });

    res.status(201).json(shipment);
  } catch (error) {
    next(error);
  }
});

/**
 * PATCH /api/admin/assign/:shipmentId - Assign driver to shipment
 */
router.patch("/assign/:shipmentId", validateAssignDriver, async (req, res, next) => {
  try {
    const shipment = await Shipment.findById(req.params.shipmentId);

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    const driver = await User.findById(req.body.driverId);

    if (!driver || driver.role !== "driver") {
      return res.status(400).json({ message: "Invalid driver" });
    }

    shipment.assignedDriver = driver._id;
    shipment.status = "Dispatched";

    shipment.history.push({
      status: "Dispatched",
      location: { lat: 0, lng: 0, address: "Warehouse" },
      time: new Date(),
    });

    await shipment.save();

    res.json({
      message: "Driver assigned successfully",
      shipment,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/admin/inventory - Get all shipments in stock
 */
router.get("/inventory", async (req, res, next) => {
  try {
    const shipments = await Shipment.find({ status: "In Stock" })
      .populate("assignedDriver", "name email phoneNumber")
      .populate("customer", "name email");

    res.json(shipments);
  } catch (error) {
    next(error);
  }
});

export default router;