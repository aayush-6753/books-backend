// config/db.js
import mongoose from 'mongoose';
import 'dotenv/config';

const connectDB = async () => {
    try {
        // process.env.MONGO_URI grabs the string from your .env file
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error connecting to MongoDB: ${error.message}`);
        process.exit(1); // Exit process with failure
    }
};

export default connectDB;