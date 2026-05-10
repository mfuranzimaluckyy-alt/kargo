import express from "express";
import { Shipment } from "../models/Shipment.js";

const router = express.Router();

/**
 * GET /api/track/:trackingNumber - Public tracking
 */
router.get("/:trackingNumber", async (req, res, next) => {
  try {
    const shipment = await Shipment.findOne({
      trackingNumber: req.params.trackingNumber,
    })
      .populate("assignedDriver", "name phoneNumber")
      .populate("customer", "name email");

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    res.json({
      trackingNumber: shipment.trackingNumber,
      status: shipment.status,
      currentLocation: shipment.currentLocation,
      history: shipment.history,
      assignedDriver: shipment.assignedDriver,
      customer: shipment.customer,
      startTime: shipment.startTime,
      endTime: shipment.endTime,
      proofOfDelivery: shipment.proofOfDelivery,
    });
  } catch (error) {
    next(error);
  }
});

export default router;