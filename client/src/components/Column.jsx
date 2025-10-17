import React,{useState} from "react"
import IdeaCard from "./IdeaCard.jsx"
export default function Column({name,color,items,onAdd,onMove,onEdit,onDelete}){
  const [text,setText]=useState("")
  const allow=e=>e.preventDefault()
  const drop=e=>{const id=e.dataTransfer.getData("text/plain");if(id)onMove(id,name)}
  return <div className="column" onDragOver={allow} onDrop={drop}>
    <div className="col-head">
      <div className="title"><span className={"dot "+color}></span><span>{name}</span></div>
      <div className="count">{items.length}</div>
    </div>
    <div className="new">
      <input className="input" placeholder={"Add to "+name} value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&text.trim()){onAdd(text.trim(),name);setText("")}}}/>
      <button className="btn" onClick={()=>{if(text.trim()){onAdd(text.trim(),name);setText("")}}}>Add</button>
    </div>
    <div className="lane">
      {items.map(i=><IdeaCard key={i._id} item={i} color={color} onEdit={onEdit} onDelete={onDelete}/>)}
    </div>
  </div>
}
