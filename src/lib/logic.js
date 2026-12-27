export const GRUPOS=['Pecho','Espalda','Pierna','Hombro','Brazo','Core']
// 1RM de 100 puntos en veces el peso corporal (hombre). S (80) = de lo mejor del gimnasio.
// Ejercicios con barra o mancuernas: escala de barra. Solo mancuernas: peso de una.
const REF=[[/abdom|crunch/,1.6],[/curl femoral/,1.5],[/martillo/,.55],[/predicador/,1.15],[/curl/,.9],[/tras nuca/,1],[/frances/,.9],[/triceps/,1.3],
[/lateral.*polea/,.5],[/lateral/,.45],[/pajaro|face/,1.2],[/hombro.*maquina/,1.6],[/militar/,1.1],
[/inclinado/,1.5],[/declinado/,1.8],[/apertura|cruce/,1.3],[/banca/,1.75],
[/jalon|dominada/,1.7],[/remo.*polea/,1.8],[/remo/,1.6],[/pull over/,1.2],
[/rumano/,2.4],[/peso muerto/,3],[/hip thrust/,3],[/hack/,3],[/sentadilla/,2.5],[/extension de pierna/,2],[/talones|pantorrilla/,3],[/zancada|step/,.8]]
const GRUPO={Pecho:1.7,Espalda:1.8,Pierna:2.6,Hombro:1.2,Brazo:1.2,Core:1.6}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
export function puntajes(p){
  const out={}
  for(const g of GRUPOS){
    const v=p.lifts.filter(l=>norm(l.g)===norm(g)&&!/prensa/.test(l.n)).map(l=>l.kg*(1+Math.min(l.reps,12)/30)/(REF.find(r=>r[0].test(norm(l.n)))?.[1]??GRUPO[g]))
    const alto=((p.altura||175)/175)**.3
    const ref=(p.peso||70)*(p.sexo==='F'?.65:1)/alto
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
