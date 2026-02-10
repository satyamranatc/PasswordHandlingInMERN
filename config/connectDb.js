import mongoose from "mongoose";
import "dotenv/config"

let MONGO_URI = process.env.MONGO_URI;

export default async function connectDb()
{
    try
    {
        await mongoose.connect(MONGO_URI);
        console.log("Mongo Db Connected...");
    }
    catch(e)
    {
        console.log(e)
    }
}