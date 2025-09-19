import mongoose from "mongoose";

const connectDB = () => {
    const mongoUri = process.env.MONGODB_URI
    try {
        mongoose.connect(mongoUri);
        console.log("Conectado a MongoDB")
    } catch (error) {
        console.error("Error de conexion", error);
    }
};

export default connectDB;