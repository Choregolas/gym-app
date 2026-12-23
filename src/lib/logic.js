export const GRUPOS=['Pecho','Espalda','Pierna','Hombro','Brazo','Core']
// Referencia aproximada de 1RM/peso corporal en nivel élite (hombre)
const ELITE={Pecho:1.6,Espalda:1.8,Pierna:2.6,Hombro:.9,Brazo:.7,Core:.8}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
export function puntajes(p){
  const out={}
  for(const g of GRUPOS){
    const v=p.lifts.filter(l=>norm(l.g)===norm(g)&&!/prensa/.test(l.n)).map(l=>l.kg*(1+Math.min(l.reps,12)/30))
    const alto=((p.altura||175)/175)**.3
    const ref=ELITE[g]*(p.peso||70)*(p.sexo==='F'?.65:1)/alto
    out[g]=v.length?Math.min(100,Math.round(Math.max(...v)/ref*100)):0
  }
  return out
}
const T=[[95,'S+'],[80,'S'],[65,'A'],[50,'B'],[35,'C'],[20,'D'],[0,'E']]
export function rango(x){
  const i=T.findIndex(t=>x>=t[0]), sig=T[i-1]
  return {letra:T[i][1],sig:sig?.[1],pct:sig?Math.round((x-T[i][0])/(sig[0]-T[i][0])*100):100}
}
export const total=p=>{const v=Object.values(puntajes(p));return Math.round(v.reduce((a,b)=>a+b,0)/v.length)}
export const imc=p=>p.peso&&p.altura?(p.peso/(p.altura/100)**2).toFixed(1):'–'
