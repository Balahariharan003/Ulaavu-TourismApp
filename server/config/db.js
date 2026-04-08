import mongoose from "mongoose";

const connectDB = async () => {
   try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost/ulaavu');
    console.log('DB connected');
   }catch(err) {
    console.error("DB connection error:", err);
    process.exit(1);
   }
}

export default connectDB;