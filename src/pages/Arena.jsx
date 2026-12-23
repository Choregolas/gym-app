import {useEffect,useState} from 'react'
import {GRUPOS,puntajes,imc} from '../lib/logic'
const MOVES=['jab','cross','hook','upper','kick','low','knee','spin','dash','slam']
const ZONA={Pecho:92,Espalda:120,Pierna:250,Hombro:76,Brazo:125,Core:150}
function Fighter({p,cls}){
  const h=(p.altura||170)/175, w=Math.min(1.45,Math.max(.75,(+imc(p)||22)/23)), f=p.sexo==='F'
  return <g className={cls}><g transform={`scale(${h})`}>
    <circle cx="0" cy="-205" r="18"/>{f&&<path d="M-14 -218 Q-42 -205 -26 -168 L-12 -195Z"/>}
    <path d={`M${-24*w} -184 H${24*w} L${(f?11:15)*w} -130 L${(f?23:16)*w} -96 H${-(f?23:16)*w} L${-(f?11:15)*w} -130Z`}/>
    <g className="leg back"><path className="limb" style={{strokeWidth:15*w}} d="M-8 -100 L-24 -52 L-28 0"/></g>
    <g className="leg front"><path className="limb" style={{strokeWidth:15*w}} d="M8 -100 L26 -52 L30 0"/></g>
    <g className="arm back"><path className="limb" style={{strokeWidth:11*w}} d="M-16 -176 L-8 -136 L20 -158"/><circle cx="22" cy="-160" r="10"/></g>
    <g className="arm front"><path className="limb" style={{strokeWidth:11*w}} d="M16 -176 L34 -140 L48 -172"/><circle cx="50" cy="-174" r="10"/></g>
  </g></g>
}
export default function Arena({gente,yo}){
  const [a,setA]=useState(yo),[b,setB]=useState(gente.find(p=>p.nombre!==yo).nombre),[turns,setTurns]=useState(null),[i,setI]=useState(-1)
  const A=gente.find(p=>p.nombre===a),B=gente.find(p=>p.nombre===b),sa=puntajes(A),sb=puntajes(B)
  function start(){
    setTurns([...MOVES].sort(()=>Math.random()-.5).slice(0,8).map((m,k)=>{const who=k%2,g=GRUPOS[(Math.random()*6)|0],s=who?sb:sa
      return {m,who,g,d:Math.round((5+s[g]/4)*(.85+Math.random()*.3))}}));setI(0)
  }
  useEffect(()=>{if(!turns||i>=turns.length)return;const t=setTimeout(()=>setI(i+1),950);return()=>clearTimeout(t)},[i,turns])
  const dmg=w=>turns?turns.slice(0,i+1).filter(t=>t.who===w).reduce((s,t)=>s+t.d,0):0
  const max=turns?Math.max(1,...[0,1].map(w=>turns.filter(t=>t.who===w).reduce((s,t)=>s+t.d,0))):1
  const t=turns?.[i], end=turns&&i>=turns.length
  const pick=(v,f)=><select value={v} onChange={e=>{f(e.target.value);setTurns(null)}}>{gente.map(p=><option key={p.nombre}>{p.nombre}</option>)}</select>
  const cls=w=>!t?(end&&(dmg(w)<dmg(1-w))?'ko':'idle'):t.who===w?'atk '+t.m:'hurt'
  return <><h1>Ring</h1><div className="vs">{pick(a,setA)}<b>vs</b>{pick(b,setB)}</div>
    <div className="hp">{[0,1].map(w=><div className="bar" key={w}><i style={{width:100-dmg(1-w)/max*100+'%'}}/></div>)}</div>
    <svg className="ring" viewBox="0 0 360 290">
      {[175,205,235].map(y=><path key={y} className="rope" d={`M10 ${y}H350`}/>)}<path className="rope" d="M10 165V270M350 165V270M0 270H360"/>
      <g key={'a'+i} transform="translate(125 270)"><Fighter p={A} cls={cls(0)}/></g>
      <g key={'b'+i} transform="translate(235 270) scale(-1 1)"><Fighter p={B} cls={cls(1)}/></g>
      {t&&<text key={i} className="hit" x={t.who?125:235} y={270-ZONA[t.g]}>-{t.d} {t.g}</text>}
    </svg>
    <button className="main" disabled={a===b||(turns&&!end)} onClick={start}>{end?'Revancha':'Pelear'}</button>
    {end&&<h2>{dmg(0)===dmg(1)?'Empate':`Gana ${dmg(0)>dmg(1)?a:b}`}</h2>}
    <div className="panel">{[[`Altura cm`,A.altura,B.altura],['Peso kg',A.peso,B.peso],['IMC',imc(A),imc(B)],['Edad',A.edad,B.edad],...GRUPOS.map(g=>[g,sa[g],sb[g]])].map(([n,x,y])=><div className="cmp" key={n}><b className={+x>+y?'win':''}>{x??'–'}</b><span>{n}</span><b className={+y>+x?'win':''}>{y??'–'}</b></div>)}</div>
  </>
}
