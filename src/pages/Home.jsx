import Tier from '../components/Tier'
import Body from '../components/Body'
import Radar from '../components/Radar'
import Avatar,{Flame} from '../components/Avatar'
import {rango,total} from '../lib/logic'
export default function Home({gente,yo,act}){
  const me=gente.find(p=>p.nombre===yo)
  return <>
    <section className="panel"><header><h2>Hoy</h2><Flame on={me.hoyListo} n={me.racha}/></header>
      {me.activos.map(h=><button key={h} className={'check'+(me.marcados[h]?' done':'')} onClick={()=>act('habito',{habito:h,valor:!me.marcados[h]})}>{h.toLowerCase()}<i/></button>)}
      <details><summary>Elegir hábitos de mi racha</summary>{me.habitos.map(h=><label key={h}><input type="checkbox" checked={me.activos.includes(h)} onChange={()=>act('perfil',{datos:{habitos:me.activos.includes(h)?me.activos.filter(x=>x!==h):[...me.activos,h]}})}/> {h.toLowerCase()}</label>)}</details>
    </section>
    <div className="cards">{gente.map(p=><article key={p.nombre} className={'panel'+(p===me?' mine':'')}>
      <header><Avatar p={p}/><h3>{p.nombre}</h3><Flame on={p.hoyListo} n={p.racha}/><Tier l={rango(total(p)).letra}/></header>
      <div className="duo"><Body p={p}/><Body p={p} back/></div>
      <details><summary>Fortalezas</summary><Radar p={p} tri/><Radar p={p}/></details>
    </article>)}</div>
    <p className="legend">Verde recuperado, amarillo leve, naranja moderada, rojo alta.</p>
  </>
}
