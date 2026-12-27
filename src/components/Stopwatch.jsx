import {useEffect,useState} from 'react'
export default function Stopwatch(){
  const [inicio,setInicio]=useState(null),[base,setBase]=useState(0),[,tick]=useState(0)
  useEffect(()=>{if(!inicio)return;const t=setInterval(()=>tick(x=>x+1),100);return()=>clearInterval(t)},[inicio])
  const ms=base+(inicio?Date.now()-inicio:0),s=Math.floor(ms/1000)
  const toggle=()=>{if(inicio){setBase(ms);setInicio(null)}else setInicio(Date.now())}
  return <div className="crono"><b>{String(Math.floor(s/60)).padStart(2,'0')}:{String(s%60).padStart(2,'0')}</b>
    <button type="button" className={inicio?'':'sel'} onClick={toggle}>{inicio?'Pausar':base?'Seguir':'Cronómetro'}</button>
    <button type="button" disabled={!ms} onClick={()=>{setBase(0);setInicio(null)}}>Reiniciar</button></div>
}
