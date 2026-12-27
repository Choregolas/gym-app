import {useEffect,useState} from 'react'
import {api} from '../lib/api'
import Rest,{prepararSonido} from '../components/Rest'
const D=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']
const inicial=(e,v)=>Array.from({length:Math.max(e.series,v.hoy.length)},(_,i)=>({kg:v.hoy[i]?.kg??'',reps:v.hoy[i]?.reps??''}))
function Exercise({e,dia,state,act,descansar}){
  const [tipo,setTipo]=useState(e.tipo),v=e.vars[tipo],[sets,setSets]=useState(()=>inicial(e,v))
  const set=(i,k,x)=>setSets(sets.map((s,j)=>j===i?{...s,[k]:x}:s))
  const cambiar=t=>{setTipo(t);setSets(inicial(e,e.vars[t]))}
  const repetir=()=>setSets(sets.map((s,i)=>{const p=v.anterior[i]||v.anterior.at(-1);return{kg:p.kg,reps:p.reps}}))
  return <details className={'panel ex '+state}><summary><b>{e.nombre}</b><span>{e.series} x {e.reps} · {state}</span></summary>
    <p className="prev">{v.anterior?'Sesión pasada: '+v.anterior.map(s=>`${s.kg} kg × ${s.reps}`).join(', '):'Sin registro previo'}</p>
    <div className="set cab"><span>{tipo==='Mancuernas'?'kg por mancuerna':tipo==='Barra'?'kg totales':'kg'}</span><span>reps</span></div>
    {sets.map((s,i)=><div className="set" key={tipo+i}>{['kg','reps'].map(k=><input key={k} inputMode="decimal" placeholder={String(v.anterior?.[i]?.[k]??(k==='kg'?v.kg??k:e.reps))} value={s[k]} onChange={x=>set(i,k,x.target.value)}/>)}</div>)}
    {e.doble&&<div className="tipo">{['Barra','Mancuernas'].map(t=><button key={t} className={t===tipo?'sel':''} onClick={()=>cambiar(t)}>{t}</button>)}</div>}
    <div className="acciones"><button onClick={()=>setSets([...sets,{kg:'',reps:''}])}>Agregar serie</button>
      {v.anterior&&<button onClick={repetir}>Repetir anterior</button>}
      {e.descanso>0&&<button onClick={()=>descansar(e.descanso)}>Descanso {e.descanso} s</button>}</div>
    <button className="main" onClick={()=>act('guardar',{dia,ejercicio:e.nombre,sets,carga:e.doble?tipo:null})}>Guardar y completar</button>
    <button onClick={()=>act('estado',{dia,ejercicio:e.nombre,estado:'Cancelado'})}>Cancelar ejercicio</button>
  </details>
}
export default function Today({me,act}){
  const [dia,setDia]=useState(D[(new Date().getDay()+6)%7]),[r,setR]=useState(null),[err,setErr]=useState(''),[fin,setFin]=useState(0)
  useEffect(()=>{setR(null);setErr('');api('rutina',{dia}).then(j=>setR(j.rutina)).catch(e=>setErr(e.message))},[dia])
  const info=me.semana[D.indexOf(dia)]
  const descansar=s=>{prepararSonido();setFin(Date.now()+s*1000)}
  return <><nav className="chips">{D.map(d=><button key={d} className={d===dia?'sel':''} onClick={()=>setDia(d)}>{d.slice(0,3)}</button>)}</nav>
    <h2>{info.enfoque||dia}</h2>{err&&<p className="err">{err}</p>}{!r&&!err&&<p>Cargando</p>}
    {r&&!r.ejercicios.length&&<p>Día de descanso.</p>}
    {r?.ejercicios.map(e=><Exercise key={dia+e.nombre} e={e} dia={dia} act={act} descansar={descansar} state={info.ejercicios.find(x=>x.nombre===e.nombre)?.estado}/>)}
    {fin>0&&<Rest fin={fin} cerrar={()=>setFin(0)}/>}
  </>
}
