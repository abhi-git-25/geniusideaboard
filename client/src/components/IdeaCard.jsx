import React,{useState} from "react"
export default function IdeaCard({item,color,onEdit,onDelete}){
  const [editing,setEditing]=useState(false)
  const [value,setValue]=useState(item.title)
  const start=e=>{e.dataTransfer.setData("text/plain",item._id)}
  return <div className="card drag" draggable onDragStart={start}>
    {editing?
      <div className="editing">
        <input className="input" value={value} onChange={e=>setValue(e.target.value)} />
        <button className="btn" onClick={()=>{if(value.trim())onEdit(item._id,value.trim());setEditing(false)}}>Save</button>
        <button className="btn" onClick={()=>{setValue(item.title);setEditing(false)}}>Cancel</button>
      </div>
      :
      <>
        <h4>{item.title}</h4>
        <div className="actions">
          <button className="btn" onClick={()=>setEditing(true)}>Edit</button>
          <button className="btn" onClick={()=>onDelete(item._id)}>Delete</button>
        </div>
      </>
    }
  </div>
}
