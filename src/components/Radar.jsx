import {GRUPOS,puntajes} from '../lib/logic'
const pt=(i,v,n)=>{const a=i/n*Math.PI*2-Math.PI/2;return [150+Math.cos(a)*v,130+Math.sin(a)*v]}
export default function Radar({p,tri}){
  const s=puntajes(p)
  const ejes=tri?[['Empuje',(s.Pecho+s.Hombro)/2],['Tirón',(s.Espalda+s.Brazo)/2],['Base',(s.Pierna+s.Core)/2]]:GRUPOS.map(g=>[g,s[g]])
  const n=ejes.length, poly=f=>ejes.map((e,i)=>pt(i,f(e),n)).join(' ')
  return <svg viewBox="0 0 300 260">
    {[25,50,75,100].map(r=><polygon key={r} className="grid" points={poly(()=>r)}/>)}
    <polygon className="area" points={poly(e=>e[1])}/>
    {ejes.map(([t,v],i)=>{const [x,y]=pt(i,118,n);return <text key={t} x={x} y={y}>{t} {Math.round(v)}</text>})}
  </svg>
}
