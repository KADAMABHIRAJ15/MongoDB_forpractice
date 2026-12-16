import mongoose from "mongoose";
const forpracticeSchema = new mongoose.Schema({
    name:{type:String,required:true},
    id:{type:Number,required:true},
    salary:{type:Number,required:true}
})

export const data = mongoose.model("practice",forpracticeSchema)