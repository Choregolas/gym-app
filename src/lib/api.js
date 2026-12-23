export async function api(action,extra={}){
  const r=await fetch('/api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:localStorage.code,action,...extra})})
  const j=await r.json()
  if(!j.ok) throw new Error(j.error)
  return j
}
