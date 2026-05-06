const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URL;

    if (!mongoUri) {
      throw new Error('MongoDB connection string is missing. Set MONGO_URI or MONGODB_URL in backend/.env');
    }

    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
  } catch (err) {
    console.error("Error connecting to MongoDB", err);
    process.exit(1);
  }
}

module.exports = connectDB
