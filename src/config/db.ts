import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://admin:admin1234@cluster0.s2mygmw.mongodb.net/')
        console.log("connected");

    } catch (error) {
        console.log("connection error", error);

    }
}

export default connectDB;
// module.exports= connectDB;