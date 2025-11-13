import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    user:{
        type:String,
        required:true,
        unique :true,
    },
    password:{
        type:String,
        required:true,
    },
    role:{
        type:String,
        required:true,
        enum:["admin", "manager", "user", "organizer"]
    }

},
{timestamps:true});

export default mongoose.model("User", userSchema);