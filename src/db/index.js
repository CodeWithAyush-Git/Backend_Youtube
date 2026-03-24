import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

async function connectDB() {
  try {
    const connectionInstance = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: DB_NAME,
    });
    console.log("Connected to MongoDB", connectionInstance.connection.host);
  } catch (error) {
    console.log("Error connecting to MongoDB", error);
  }
}
export default connectDB;


