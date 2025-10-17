import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import ideas from "./routes/ideas.js"
dotenv.config()
const app=express()
app.use(cors())
app.use(express.json())
app.use("/api/ideas",ideas)
const uri=process.env.MONGODB_URI
const port=process.env.PORT||4000
mongoose.connect(uri).then(()=>{app.listen(port,()=>{})}).catch(()=>{process.exit(1)})
