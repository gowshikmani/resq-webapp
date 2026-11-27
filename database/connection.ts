
import mongoose from "mongoose";

let connectionPromise: Promise<typeof mongoose> | null = null;

export const connectDatabase = async (): Promise<void> => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error(
      "MONGODB_URI is not defined. Check your environment configuration."
    );
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(mongoUri, {
        serverSelectionTimeoutMS: 10000,
      })
      .catch((error: unknown) => {
        connectionPromise = null;
        throw error;
      });
  }

  try {
    await connectionPromise;

    console.log("RESQ: MongoDB connected successfully.");
    console.log(`Database: ${mongoose.connection.name}`);
  } catch (error: unknown) {
    console.error("RESQ: MongoDB connection failed.", error);
    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    connectionPromise = null;

    console.log("RESQ: MongoDB disconnected.");
  }
};