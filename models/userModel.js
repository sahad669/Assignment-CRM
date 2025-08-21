 import mongoose from "mongoose";
const userSchema =mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['admin','staff'],
        default:'staff',
    }
})

const user1Model = mongoose.model('users',userSchema)
export default user1Model