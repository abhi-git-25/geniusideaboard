import React,{useEffect,useMemo,useState} from "react"
import Board from "./components/Board.jsx"
import {getIdeas,addIdea,editIdea,removeIdea} from "./api.js"
export default function App(){
  const [items,setItems]=useState([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{getIdeas().then(d=>{setItems(d);setLoading(false)})},[])
  const grouped=useMemo(()=>({AI:items.filter(x=>x.tech==="AI"),AR:items.filter(x=>x.tech==="AR"),Robotics:items.filter(x=>x.tech==="Robotics")}),[items])
  const onAdd=async (title,tech)=>{const v=await addIdea({title,tech});setItems(s=>[...s,v])}
  const onMove=async (id,tech)=>{setItems(s=>s.map(x=>x._id===id?{...x,tech}:x));await editIdea(id,{tech})}
  const onEdit=async (id,title)=>{setItems(s=>s.map(x=>x._id===id?{...x,title}:x));await editIdea(id,{title})}
  const onDelete=async (id)=>{setItems(s=>s.filter(x=>x._id!==id));await removeIdea(id)}
  if(loading)return null
  return <div className="app">
    <div className="header">
      <h1>Genus Idea Board</h1>
      <div className="small">AI • AR • Robotics</div>
    </div>
    <Board grouped={grouped} onAdd={onAdd} onMove={onMove} onEdit={onEdit} onDelete={onDelete} />
  </div>
}
