import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if(!MONGODB_URI){
    throw new Error("Please provide the MONGODB_URI in env variables")
}
// Reuse cached connection if available
let cached = global.mongoose;

if(!cached){
    cached = global.mongoose = {conn:null , promise:null};
}

export async function connectToDatabase(){
     // If already connected, return the cached connection
    if(cached.conn){
        return cached.conn;
    }
  // Create a new connection promise if not already created
    if(!cached.promise){

        const opts = {
            bufferCommands : true,
            maxPoolSize:10
        }

        mongoose.connect(MONGODB_URI,opts)
        .then(()=>mongoose.connection)
    }

    try{
        cached.conn = await cached.promise;

    }catch(error){
        cached.promise = null;
        throw error
    }
    return cached.conn
}