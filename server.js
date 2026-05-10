import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";

import { connectDB } from "./config/db.js";
import { Shipment } from "./models/Shipment.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import driverRoutes from "./routes/driverRoutes.js";
import trackRoutes from "./routes/trackRoutes.js";

dotenv.config();

/**
 * 🚀 APP + HTTP SERVER
 */
const app = express();
const httpServer = createServer(app);

/**
 * 📡 SOCKET.IO SETUP
 */
const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

/**
 * 🔌 SOCKET CONNECTION
 */
io.on("connection", (socket) => {
  console.log("🟢 User connected:", socket.id);

  /**
   * 🚚 Join tracking room
   */
  socket.on("joinTracking", (trackingNumber) => {
    socket.join(trackingNumber);
    console.log(`📦 Joined room: ${trackingNumber}`);
  });

  /**
   * 📍 Driver sends location update
   */
  socket.on("locationUpdate", async (data) => {
    try {
      const shipment = await Shipment.findOne({ trackingNumber: data.trackingNumber });
      if (shipment && shipment.status === "In Transit") {
        shipment.currentLocation = {
          lat: data.lat,
          lng: data.lng,
          address: data.address || shipment.currentLocation.address,
        };
        await shipment.save();
        io.to(data.trackingNumber).emit("locationChanged", {
          lat: data.lat,
          lng: data.lng,
          address: data.address,
        });
      }
    } catch (error) {
      console.error("Location update error:", error);
    }
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

/**
 * 🌐 MIDDLEWARE
 */
app.use(cors());
app.use(express.json());

/**
 * 📦 ROUTES
 */
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/driver", driverRoutes);
app.use("/api/track", trackRoutes);

/**
 * 🚨 ERROR HANDLING MIDDLEWARE
 */
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ message: err.message });
});

/**
 * 🧪 TEST ROUTE
 */
app.get("/", (req, res) => {
  res.send("Shipment API running 🚚");
});

/**
 * 🚀 START SERVER AFTER DB CONNECT
 */
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    httpServer.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ DB connection failed:", err.message);
  });