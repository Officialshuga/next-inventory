import mongoose from "mongoose";

const MONGO_URL = process.env.MONGOURL
if (!MONGO_URL) {
    throw new Error(
        "please define MONGO_URL"
    );
}

let cached = global.mongooseConn
if (!cached) {
    cached = global.mongooseConn = { conn: null, promise: null }
}

const connect = async()=>{
    if(cached.conn){
        return cached.conn
    }
    if(!cached.promise){
        cached.promise = mongoose.connect(MONGO_URL)
        .then((mongoose)=> mongoose);
    }
    cached.conn = await cached.promise;
    return cached.conn;
}

export default connect;