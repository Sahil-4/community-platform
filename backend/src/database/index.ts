import mongoose from "mongoose";

export const connect = async () => {
  try {
    const DATABASE_URL = process.env.DATABASE_URL;
    const DATABASE_NAME = process.env.DATABASE_NAME;

    if (!DATABASE_URL) throw new Error("DATABASE_URL not defined");
    if (!DATABASE_NAME) throw new Error("DATABASE_NAME not defined");

    await mongoose.connect(DATABASE_URL, {
      dbName: DATABASE_NAME,
    });

    console.info("database connected");
  } catch (error) {
    throw error;
  }
};
