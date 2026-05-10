import mongoose from "mongoose";

const shipmentSchema = new mongoose.Schema(
  {
    // tracking number
    trackingNumber: {
      type: String,
      unique: true,
    },

    // shipment status
    status: {
      type: String,
      enum: [
        "In Stock",
        "Dispatched",
        "In Transit",
        "Out for Delivery",
        "Delivered",
      ],
      default: "In Stock",
    },

    // current location
    currentLocation: {
      lat: {
        type: Number,
        default: 0,
      },

      lng: {
        type: Number,
        default: 0,
      },

      address: {
        type: String,
        default: "Warehouse",
      },
    },

    // shipment history
    history: [
      {
        status: String,

        location: {
          lat: Number,
          lng: Number,
          address: String,
        },

        time: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // assigned driver
    assignedDriver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // customer
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // delivery timing
    startTime: Date,

    endTime: Date,

    // proof of delivery photo
    proofOfDelivery: {
      type: String, // URL from Cloudinary
    },
  },
  {
    timestamps: true,
  }
);

/**
 * AUTO GENERATE TRACKING NUMBER
 */
shipmentSchema.pre("save", function (next) {
  if (!this.trackingNumber) {
    this.trackingNumber =
      "TRK-" + Math.floor(100000 + Math.random() * 900000);
  }

  next();
});

export const Shipment = mongoose.model("Shipment", shipmentSchema);