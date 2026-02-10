import mongoose from "mongoose";

let userSchema = new mongoose.Schema({
    fullName:String,
    avatar:String,
    email:{
        type:String,
        unique:true
    },
    password:String
},{
    timestamps:true
});

export default mongoose.model("User",userSchema);