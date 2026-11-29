import mongoose from "mongoose";

const connectDB = async ()=>{
    try{
        const connectionInstance = await mongoose.connect(`${process.env.MONGO_DB}`)
        console.log(`\nmongoDB connected  !! DB host ${connectionInstance.connection.host}`)
    }catch(error){
        console.log("mongoDB connection error", error)
        process.exit(1)
    }
}

export  default connectDB