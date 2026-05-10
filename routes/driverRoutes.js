import express from "express";
import { Shipment } from "../models/Shipment.js";
import { protect } from "../middleware/authMiddleware.js";
import { checkRole } from "../middleware/roleMiddleware.js";
import { validateUpdateStatus } from "../utils/validation.js";

const router = express.Router();

// All routes require authentication and driver role
router.use(protect);
router.use(checkRole("driver"));

/**
 * GET /api/driver/my-tasks - Get shipments assigned to driver
 */
router.get("/my-tasks", async (req, res, next) => {
  try {
    const shipments = await Shipment.find({
      assignedDriver: req.user._id,
    }).populate("customer", "name email");

    res.json(shipments);
  } catch (error) {
    next(error);
  }
});

/**
 * PATCH /api/driver/update-status/:id - Update shipment status
 */
router.patch("/update-status/:id", validateUpdateStatus, async (req, res, next) => {
  try {
    const shipment = await Shipment.findById(req.params.id);

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    if (shipment.assignedDriver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not your shipment" });
    }

    const { status, address, lat, lng } = req.body;

    shipment.status = status;

    if (lat && lng && address) {
      shipment.currentLocation = {
        lat: parseFloat(lat),
        lng: parseFloat(lng),
        address,
      };
    }

    shipment.history.push({
      status,
      location: shipment.currentLocation,
      time: new Date(),
    });

    if (status === "In Transit") {
      shipment.startTime = new Date();
    }

    if (status === "Delivered") {
      shipment.endTime = new Date();
      // shipment.proofOfDelivery = req.file.path; // Cloudinary URL - commented out
    }

    await shipment.save();

    res.json({
      message: "Shipment updated successfully",
      shipment,
    });
  } catch (error) {
    next(error);
  }
});

export default router;