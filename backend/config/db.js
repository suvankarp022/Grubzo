import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log('db Connected')
    } catch (error) {
        console.error('db Connection Error:', error);
    }
};

export default connectDB;