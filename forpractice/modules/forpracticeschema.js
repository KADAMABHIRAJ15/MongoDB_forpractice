import mongoose from "mongoose";
const practiceSchema = new mongoose.Schema({
    name :{type:String,required:true},
    salary:{type:Number,required:true}
})

export const data = mongoose.model("For_data",practiceSchema)