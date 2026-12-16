import mongoose from "mongoose";
const forSchema = new mongoose.Schema({
    name:{type:String,required:true},
    id:{type:Number,required:true},
    salary:{type:Number,required:true}
})
export const data = mongoose.model("for_data",forSchema)