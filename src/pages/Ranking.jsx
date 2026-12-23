import Tier from '../components/Tier'
import Avatar,{Flame} from '../components/Avatar'
import {GRUPOS,puntajes,rango,total} from '../lib/logic'
const Spark=({v})=>{const m=Math.max(1,...v),bad=v.slice(-3).reduce((a,b)=>a+b,0)/3<v.slice(0,4).reduce((a,b)=>a+b,0)/4
  const d=v.reduce((a,y,i)=>{const x=i*16.6,Y=27-y/m*24;return i?a+`C${x-8} ${27-v[i-1]/m*24} ${x-8} ${Y} ${x} ${Y}`:`M0 ${Y}`},'')
  return <svg className={'spark'+(bad?' down':'')} viewBox="0 0 100 30"><path pathLength="1" d={d}/></svg>}
export default function Ranking({gente}){
  const l=[...gente].sort((a,b)=>total(b)-total(a))
  return <><h1>Ranking</h1>{l.map((p,i)=>{const t=total(p),r=rango(t),s=puntajes(p);return <details key={p.nombre} className="panel row">
    <summary><b className="pos">{i+1}</b><Avatar p={p}/><span><b>{p.nombre}</b><Flame on={p.hoyListo} n={p.racha}/></span><Spark v={p.historia}/><strong>{t}</strong><Tier l={r.letra}/><div className="bar"><i style={{width:r.pct+'%'}}/></div></summary>
    {GRUPOS.map(g=>{const x=rango(s[g]);return <div className="group" key={g}><span>{g}</span><Tier l={x.letra}/><div className="bar"><i style={{width:x.pct+'%'}}/></div><small>{x.sig?`${x.pct}% a ${x.sig}`:'Máximo'}</small></div>})}
  </details>})}</>
}
