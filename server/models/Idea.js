import mongoose from "mongoose"
const IdeaSchema=new mongoose.Schema({title:{type:String,required:true,trim:true},tech:{type:String,enum:["AI","AR","Robotics"],required:true}}, {timestamps:true})
export default mongoose.model("Idea", IdeaSchema)
