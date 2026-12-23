import Chart from '../components/Chart'
import Tier from '../components/Tier'
import Avatar,{Flame} from '../components/Avatar'
import {GRUPOS,puntajes,rango,total} from '../lib/logic'
export default function Ranking({gente}){
  const l=[...gente].sort((a,b)=>total(b)-total(a))
  return <><h1>Ranking</h1>{l.map((p,i)=>{const t=total(p),r=rango(t),s=puntajes(p);return <details key={p.nombre} className="panel row">
    <summary><b className="pos">{i+1}</b><Avatar p={p}/><span><b>{p.nombre}</b><Flame on={p.hoyListo} n={p.racha}/></span><strong>{t}</strong><Tier l={r.letra}/><div className="bar"><i style={{width:r.pct+'%'}}/></div><Chart v={p.historia} id={p.nombre}/></summary>
    {GRUPOS.map(g=>{const x=rango(s[g]);return <div className="group" key={g}><span>{g}</span><Tier l={x.letra}/><div className="bar"><i style={{width:x.pct+'%'}}/></div><small>{x.sig?`${x.pct}% a ${x.sig}`:'Máximo'}</small></div>})}
  </details>})}</>
}
