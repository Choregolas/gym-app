import Tier from '../components/Tier'
import Body from '../components/Body'
import Radar from '../components/Radar'
import Avatar,{Flame} from '../components/Avatar'
import {rango,total} from '../lib/logic'
export default function Home({gente,yo}){
  const me=gente.find(p=>p.nombre===yo)
  return <>
    <div className="cards">{gente.map(p=><article key={p.nombre} className={'panel'+(p===me?' mine':'')}>
      <header><Avatar p={p}/><h3>{p.nombre}</h3><Flame on={p.hoyListo} n={p.racha}/><Tier l={rango(total(p)).letra}/></header>
      <div className="duo"><Body p={p}/><Body p={p} back/></div>
      <details><summary>Fortalezas</summary><Radar p={p} tri/><Radar p={p}/></details>
    </article>)}</div>
    <p className="legend">Verde recuperado, amarillo leve, naranja moderada, rojo alta.</p>
  </>
}
