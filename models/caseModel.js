import mongoose from "mongoose";

const caseSchema =mongoose.Schema({
    customer:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"customer",
        required:true
    },
    assignedTo:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    priority:{
        type:String,
        enum:['low','medium','high'],
        default:'medium'
    }
})

const caseModel = mongoose.model('cases',caseSchema)
export default caseModel