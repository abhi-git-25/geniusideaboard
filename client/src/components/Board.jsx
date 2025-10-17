import React from "react"
import Column from "./Column.jsx"
export default function Board({grouped,onAdd,onMove,onEdit,onDelete}){
  return <div className="board">
    <Column name="AI" color="ai" items={grouped.AI} onAdd={onAdd} onMove={onMove} onEdit={onEdit} onDelete={onDelete}/>
    <Column name="AR" color="ar" items={grouped.AR} onAdd={onAdd} onMove={onMove} onEdit={onEdit} onDelete={onDelete}/>
    <Column name="Robotics" color="robo" items={grouped.Robotics} onAdd={onAdd} onMove={onMove} onEdit={onEdit} onDelete={onDelete}/>
  </div>
}
