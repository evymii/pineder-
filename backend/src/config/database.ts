import mongoose from "mongoose";
import { logger } from "../utils/logger";

export const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
      throw new Error("MONGODB_URI environment variable is not set");
    }

    await mongoose.connect(mongoURI, {
      maxPoolSize: 50,
      minPoolSize: 5,
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 30000,
      connectTimeoutMS: 10000,
      maxIdleTimeMS: 30000,

      bufferCommands: false,

      writeConcern: {
        w: 1,
        j: false,
      },
    });

    mongoose.set("debug", process.env.NODE_ENV === "development");
    mongoose.set("strictQuery", false);

    mongoose.set("autoIndex", false);
    mongoose.set("autoCreate", false);

    logger.info(
      `MongoDB connected successfully - Pool: ${
        mongoose.connection.db?.admin() ? "Active" : "Connecting"
      }`
    );

    mongoose.connection.on("connected", () => {
      logger.info("MongoDB connection established");
    });

    mongoose.connection.on("error", (err) => {
      logger.error("MongoDB connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      logger.warn("MongoDB connection disconnected");
    });
  } catch (error) {
    logger.error("MongoDB connection failed", { error });
    throw error;
  }
};
