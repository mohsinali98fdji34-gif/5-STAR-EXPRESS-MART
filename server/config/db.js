import mongoose from 'mongoose';

export const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/five_stars_express_mart';
  try {
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`⚠️ MongoDB connection failed: ${err.message}`);
    console.error('Ensure MongoDB is running or update MONGO_URI in server/.env');
  }
};
