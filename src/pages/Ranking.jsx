import Avatar,{Flame} from '../components/Avatar'
import {GRUPOS,puntajes,rango,total} from '../lib/logic'
const Spark=({v})=>v.length<2?<span/>:<svg className="spark" viewBox="0 0 100 30"><polyline className={v.at(-1)<v[0]?'down':''} points={v.map((y,i)=>`${i/(v.length-1)*100},${28-y/Math.max(...v,1)*26}`).join(' ')}/></svg>
export default function Ranking({gente}){
  const l=[...gente].sort((a,b)=>total(b)-total(a))
  return <><h1>Ranking</h1>{l.map((p,i)=>{const t=total(p),r=rango(t),s=puntajes(p);return <details key={p.nombre} className="panel row">
    <summary><b className="pos">{i+1}</b><Avatar p={p}/><span><b>{p.nombre}</b><Flame on={p.hoyListo} n={p.racha}/></span><Spark v={p.historia}/><strong>{t}<small> {r.letra}</small></strong><div className="bar"><i style={{width:r.pct+'%'}}/></div></summary>
    {GRUPOS.map(g=>{const x=rango(s[g]);return <div className="group" key={g}><span>{g}</span><b>{x.letra}</b><div className="bar"><i style={{width:x.pct+'%'}}/></div><small>{x.sig?`${x.pct}% a ${x.sig}`:'Máximo'}</small></div>})}
  </details>})}</>
}
