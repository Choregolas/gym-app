import {useState} from 'react'
import Avatar,{Flame} from '../components/Avatar'
import Tier from '../components/Tier'
import Icon from '../components/Icon'
import Chart from '../components/Chart'
import {GRUPOS,puntajes,rango,total} from '../lib/logic'
const ORDEN={Fuerza:total,'XP total':p=>p.xpTotal,Racha:p=>p.racha}
const Trofeo=()=><svg className="trofeo" viewBox="0 0 24 24"><path d="M6 3h12v2h4c0 5-2 7-5 7-1 2-2 3-4 3v3h4v3H7v-3h4v-3c-2 0-3-1-4-3-3 0-5-2-5-7h4z"/></svg>
export default function Ranking({gente,me}){
  const [tab,setTab]=useState('Amigos'),[por,setPor]=useState('Fuerza'),[grupo,setGrupo]=useState('Pecho')
  const valor=tab==='Grupos'?p=>puntajes(p)[grupo]:ORDEN[por]
  const lista=[...gente].sort((a,b)=>valor(b)-valor(a)),puesto=lista.findIndex(p=>p.nombre===me.nombre)+1,mio=rango(total(me)).letra
  return <div className="rk">
    <header className="rk-top"><Trofeo/><div><h1>Ranking</h1><small>Supera tu mejor marca y sube de rango</small></div></header>
    <nav className="seg">{['Amigos','Grupos','Rangos'].map(t=><button key={t} className={t===tab?'sel':''} onClick={()=>setTab(t)}>{t}</button>)}</nav>
    <div className="rk-grid">
      <section className="panel rk-lista">{tab==='Rangos'?<>{[['S+',95],['S',80],['A',65],['B',50],['C',35],['D',20],['E',0]].map(([l,m])=><div className="rk-nivel" key={l}><Tier l={l}/><span>desde {m} puntos</span></div>)}</>:<>
        <header><h3>{tab==='Grupos'?'Por grupo muscular':'Ranking de amigos'}</h3>
          {tab==='Grupos'?<select value={grupo} onChange={e=>setGrupo(e.target.value)}>{GRUPOS.map(g=><option key={g}>{g}</option>)}</select>
          :<select value={por} onChange={e=>setPor(e.target.value)}>{Object.keys(ORDEN).map(g=><option key={g}>{g}</option>)}</select>}</header>
        {lista.map((p,i)=>{const s=puntajes(p),r=rango(tab==='Grupos'?s[grupo]:total(p));return <details key={p.nombre} className={'rk-fila p'+(i+1)}>
          <summary><b className="laurel">{i+1}</b><Avatar p={p}/><span className="quien"><b>{p.nombre}</b><Flame on={p.hoyListo} n={p.racha}/></span><span className="col"><small>Rango</small><Tier l={r.letra}/></span><strong>{valor(p)}</strong></summary>
          {GRUPOS.map(g=>{const x=rango(s[g]);return <div className="group" key={g}><span>{g}</span><Tier l={x.letra}/><div className="bar"><i style={{width:x.pct+'%'}}/></div><small>{x.sig?`${x.pct}% a ${x.sig}`:'Máximo'}</small></div>})}
        </details>})}</>}
      </section>
      <div className="rk-yo">
        <section className="panel rk-card"><div className={'rk-foto'+(puesto===1?' rey':'')}><Avatar p={me}/></div><div><h3>{me.nombre}</h3><small>Tu puesto</small><b className="puesto">#{puesto}</b></div><div className="rk-rango"><small>Rango actual</small><Tier l={mio}/></div></section>
        <section className="panel"><h3>Tu actividad</h3><div className="rk-stats">{[['nivel','Fuerza',total(me)],['total','XP total',me.xpTotal],['racha','Racha',me.racha],['mejor','Mejor racha',me.mejor]].map(([i,t,v])=><div key={t} className={'s-'+i}><Icon n={i}/><b>{v}</b><small>{t}</small></div>)}</div></section>
        <section className="panel"><h3>Tu actividad semanal</h3><Chart v={me.historia} id="rkg"/></section>
      </div>
    </div>
  </div>
}
