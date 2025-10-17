const base=import.meta.env.VITE_API_URL||"http://localhost:4000"
export async function getIdeas(){const r=await fetch(base+"/api/ideas");return r.json()}
export async function addIdea(data){const r=await fetch(base+"/api/ideas",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});return r.json()}
export async function editIdea(id,data){const r=await fetch(base+"/api/ideas/"+id,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});return r.json()}
export async function removeIdea(id){await fetch(base+"/api/ideas/"+id,{method:"DELETE"})}
