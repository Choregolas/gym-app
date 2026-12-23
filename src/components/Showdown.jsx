import {GRUPOS,puntajes,rango,total,imc} from '../lib/logic'
import Avatar from './Avatar'
import Tier from './Tier'
const C=['#ff3d57','#2fa8ff','#22e58a','#ffc22e','#b35cff','#ff7a2f']
export default function Showdown({A,B}){
  const s=[puntajes(A),puntajes(B)],t=[total(A),total(B)],w=t[0]>=t[1]?A:B,tie=t[0]===t[1]
  const wins=GRUPOS.reduce((n,g)=>[n[0]+(s[0][g]>s[1][g]),n[1]+(s[1][g]>s[0][g])],[0,0])
  return <section className="show">
    <div className="faces">{[A,B].map((p,i)=><div key={i} className={'face f'+i}><Avatar p={p}/><b>{p.nombre}</b><small>{p.altura??'–'} cm, {p.peso??'–'} kg, IMC {imc(p)}</small></div>)}<em>VS</em></div>
    {GRUPOS.map((g,k)=><div className="stat" key={g} style={{'--c':C[k],animationDelay:.5+k*.45+'s'}}>
      {[0,1].map(i=><b key={i} className={'n'+i+(s[i][g]>s[1-i][g]?' top':'')}>{s[i][g]}</b>)}<span>{g}</span></div>)}
    <div className="avg" style={{animationDelay:'3.3s'}}><b>{t[0]}</b><span>Promedio<br/>{wins[0]} a {wins[1]} zonas</span><b>{t[1]}</b></div>
    <div className="final"><i/>{!tie&&<svg viewBox="0 0 24 14"><path d="M1 14L0 2l7 5 5-7 5 7 7-5-1 12z"/></svg>}<Tier l={rango(Math.max(...t)).letra}/><h2>{tie?'Empate':w.nombre}</h2></div>
  </section>
}
