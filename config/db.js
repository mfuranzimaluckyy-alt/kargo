import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected:", conn.connection.host);
  } catch (error) {
    console.log("❌ Database connection failed:", error.message);

    // stop server if DB fails
    process.exit(1);
  }
};