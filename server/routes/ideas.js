import {Router} from "express"
import Idea from "../models/Idea.js"
const r=Router()
r.get("/",async(req,res)=>{const items=await Idea.find().sort({createdAt:1});res.json(items)})
r.post("/",async(req,res)=>{const {title,tech}=req.body;const item=await Idea.create({title,tech});res.status(201).json(item)})
r.patch("/:id",async(req,res)=>{const {id}=req.params;const {title,tech}=req.body;const item=await Idea.findByIdAndUpdate(id,{title,tech},{new:true});res.json(item)})
r.delete("/:id",async(req,res)=>{const {id}=req.params;await Idea.findByIdAndDelete(id);res.status(204).end()})
export default r
