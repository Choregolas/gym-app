import Stopwatch from '../components/Stopwatch'
import {useEffect,useState} from 'react'
import {api} from '../lib/api'
const D=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']
function Exercise({e,dia,state,act}){
  const [sets,setSets]=useState(()=>Array.from({length:Math.max(e.series,e.hoy.length)},(_,i)=>({kg:e.hoy[i]?.kg??'',reps:e.hoy[i]?.reps??''})))
  const set=(i,k,v)=>setSets(sets.map((s,j)=>j===i?{...s,[k]:v}:s))
  return <details className={'panel ex '+state}><summary><b>{e.nombre}</b><span>{e.series} x {e.reps} · {state}</span></summary>
    <p className="prev">{e.anterior?'Sesión pasada: '+e.anterior.sets.map(s=>`${s.kg??0} kg × ${s.reps}`).join(', '):'Sin registro previo'}</p>
    <Stopwatch/>
    {sets.map((s,i)=><div className="set" key={i}>{['kg','reps'].map(k=><input key={k} inputMode="decimal" placeholder={String(e.anterior?.sets[i]?.[k]??k)} value={s[k]} onChange={v=>set(i,k,v.target.value)}/>)}</div>)}
    <button className="main" onClick={()=>act('guardar',{dia,ejercicio:e.nombre,sets})}>Guardar y completar</button>
    <button onClick={()=>act('estado',{dia,ejercicio:e.nombre,estado:'Cancelado'})}>Cancelar ejercicio</button>
  </details>
}
export default function Today({me,act}){
  const [dia,setDia]=useState(D[(new Date().getDay()+6)%7]),[r,setR]=useState(null),[err,setErr]=useState('')
  useEffect(()=>{setR(null);setErr('');api('rutina',{dia}).then(j=>setR(j.rutina)).catch(e=>setErr(e.message))},[dia])
  const info=me.semana[D.indexOf(dia)]
  return <><nav className="chips">{D.map(d=><button key={d} className={d===dia?'sel':''} onClick={()=>setDia(d)}>{d.slice(0,3)}</button>)}</nav>
    <h2>{info.enfoque||dia}</h2>{err&&<p className="err">{err}</p>}{!r&&!err&&<p>Cargando</p>}
    {r&&!r.ejercicios.length&&<p>Día de descanso.</p>}
    {r?.ejercicios.map(e=><Exercise key={dia+e.nombre} e={e} dia={dia} act={act} state={info.ejercicios.find(x=>x.nombre===e.nombre)?.estado}/>)}
  </>
}
