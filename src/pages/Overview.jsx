import {useState} from 'react'
import Chart from '../components/Chart'
import Icon from '../components/Icon'
import Tier from '../components/Tier'
import Body from '../components/Body'
import Radar from '../components/Radar'
import {Flame} from '../components/Avatar'
import {GRUPOS,puntajes,rango,total} from '../lib/logic'
const Tile=({i,t,v,c})=><div className="tile" style={{'--c':c}}><span><Icon n={i}/></span><small>{t}</small><b>{v}</b></div>
export default function Overview({me,act}){
  const [tab,setTab]=useState('Resumen'),s=puntajes(me),mes=me.mes,activos=mes.filter(x=>x>0).length
  return <><nav className="seg">{['Resumen','Progreso','Estadísticas'].map(t=><button key={t} className={t===tab?'sel':''} onClick={()=>setTab(t)}>{t}</button>)}</nav>
  {tab==='Resumen'&&<>
    <div className="tiles">
      <Tile i="nivel" t="Nivel" v={Math.floor(me.xpTotal/130)+1} c="#2196ff"/><Tile i="rango" t="Rango" v={<Tier l={rango(total(me)).letra}/>} c="#8a93a6"/>
      <Tile i="hoy" t="XP hoy" v={mes[27]} c="#19e6e0"/><Tile i="total" t="XP total" v={me.xpTotal} c="#3d7bff"/>
      <Tile i="racha" t="Racha" v={<Flame on={me.hoyListo} n={me.racha}/>} c="#ff9a3d"/><Tile i="tareas" t="Tareas hoy" v={me.tareas} c="#38bdf8"/>
      <Tile i="mejor" t="Mejor racha" v={me.mejor} c="#e8b10d"/>
    </div>
    <h4>Misiones de hoy</h4><section className="panel">{me.activos.map(h=><button key={h} className={'check'+(me.marcados[h]?' done':'')} onClick={()=>act('habito',{habito:h,valor:!me.marcados[h]})}>{h.toLowerCase()}<i/></button>)}
      <details><summary>Elegir hábitos de mi racha</summary>{me.habitos.map(h=><label key={h}><input type="checkbox" checked={me.activos.includes(h)} onChange={()=>act('perfil',{datos:{habitos:me.activos.includes(h)?me.activos.filter(x=>x!==h):[...me.activos,h]}})}/> {h.toLowerCase()}</label>)}</details></section>
    <h4>Actividad semanal</h4><section className="panel"><Chart v={mes.slice(-7)}/></section>
    <h4>Constancia</h4><section className="panel">
      <div className="kpi"><b>{Math.round(activos/28*100)}%</b><span>{activos} de 28 días activos</span></div>
      <div className="heat">{mes.map((x,i)=>{const d=new Date(Date.now()-(27-i)*864e5);return <i key={i} title={`${d.toLocaleDateString('es-CL')}: ${x} XP`} className={(x?'on':'')+(i===27?' hoy':'')} style={{'--o':Math.min(1,.35+x/100)}}>{d.getDate()}</i>})}</div>
    </section></>}
  {tab==='Progreso'&&<section className="panel">{[['General',total(me)],...GRUPOS.map(g=>[g,s[g]])].map(([g,v])=>{const r=rango(v);return <div className="group" key={g}><span>{g}</span><Tier l={r.letra}/><div className="bar"><i style={{width:r.pct+'%'}}/></div><small>{r.sig?`${r.pct}% a ${r.sig}`:'Máximo'}</small></div>})}</section>}
  {tab==='Estadísticas'&&<section className="panel"><div className="duo"><Body p={me}/><Body p={me} back/></div><Radar p={me} tri/><Radar p={me}/></section>}
  </>
}
