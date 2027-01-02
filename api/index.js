import {createSign} from 'node:crypto'
const CODIGOS={'4827':'Fernanda','7193':'Luis','3058':'Ricardo','6412':'Leo'}
const DIAS=['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']
const iso=d=>d.toISOString().slice(0,10)
const hoy=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago'}).format(new Date())
const mas=(f,n)=>{const d=new Date(f+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return iso(d)}
const dow=()=>(new Date(hoy()+'T12:00:00Z').getUTCDay()+6)%7
const fechaDe=i=>mas(hoy(),i-dow())
// ejercicio: [fila con barra, fila con mancuernas, tipo por defecto]
const PARES={'Press banca':['Press banca','Banca mancuernas','Barra'],'Press militar':['Press militar barra','Press militar','Mancuernas'],'Inclinado mancuernas':['Press inclinado','Inclinado mancuernas','Mancuernas'],'Remo con barra':['Remo con barra','Remo con mancuerna','Barra'],'Remo con mancuerna':['Remo con barra','Remo con mancuerna','Mancuernas'],'Curl con barra':['Curl con barra','Curl con mancuerna','Barra'],'Peso muerto rumano':['Peso muerto rumano','Peso muerto rumano mancuerna','Barra']}
const filaDe=(e,t)=>PARES[e]?PARES[e][t==='Barra'?0:1]:e
const NOMBRES=['Fernanda','Luis','Ricardo','Leo']
let tk={exp:0}
async function token(){
  if(Date.now()<tk.exp) return tk.v
  if(!process.env.GOOGLE_CREDENTIALS||!process.env.SHEET_ID) throw new Error('Faltan GOOGLE_CREDENTIALS o SHEET_ID en Vercel')
  const c=JSON.parse(process.env.GOOGLE_CREDENTIALS),t=Math.floor(Date.now()/1000)
  const b=o=>Buffer.from(JSON.stringify(o)).toString('base64url')
  const u=b({alg:'RS256',typ:'JWT'})+'.'+b({iss:c.client_email,scope:'https://www.googleapis.com/auth/spreadsheets',aud:'https://oauth2.googleapis.com/token',iat:t,exp:t+3600})
  const jwt=u+'.'+createSign('RSA-SHA256').update(u).sign(c.private_key,'base64url')
  const j=await (await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion:jwt})})).json()
  if(!j.access_token) throw new Error('Google rechazó la clave')
  tk={v:j.access_token,exp:Date.now()+3e6};return tk.v
}
async function g(path,body){
  const r=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+process.env.SHEET_ID+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+await token(),'Content-Type':'application/json'},body:body&&JSON.stringify(body)})
  const j=await r.json()
  if(j.error) throw new Error('Google Sheets: '+j.error.message)
  return j
}
const col=c=>(c>25?col(Math.floor(c/26)-1):'')+String.fromCharCode(65+c%26)
const celda=(n,r,c,v)=>({range:`${n}!${col(c)}${r+1}`,values:[[v]]})
const escribir=data=>data.length&&g('/values:batchUpdate',{valueInputOption:'RAW',data})
const fecha=v=>typeof v==='number'?iso(new Date((v-25569)*864e5)):String(v||'').slice(0,10)
function hoja(n,d){
  const v=(r,c)=>d[r]?.[c]??''
  const find=(a,b)=>{for(let r=0;r<d.length;r++){const c=(d[r]||[]).findIndex((x,i)=>x===a&&(!b||d[r][i+1]===b));if(c>=0)return{r,c}}throw new Error(`No encontré "${a}" en la hoja ${n}`)}
  const S=find('Lunes','Martes'),L=find('Ejercicio','Músculo'),D=find('DÍAS')
  const h={sexo:n==='Fernanda'?'F':'M',lib:{},hab:{},log:{},estado:{},perfil:{},kg:{},S,L,habitos:[],filas:[],cols:{},hoyFila:-1}
  const nombres=[]
  for(let r=S.r+1;r<L.r&&r<S.r+60;r++){const e=String(v(r,S.c-1));if(/^Ejercicio \d+$/.test(e))nombres.push(r);if(e==='Enfoque')h.enfoqueFila=r}
  h.enfoque=DIAS.map((_,i)=>v(h.enfoqueFila,S.c+i))
  h.dias=DIAS.map((_,i)=>nombres.map(r=>{const e=String(v(r,S.c+i)).trim();if(e){h.filas.push({r:r+2,c:S.c+i,i,e});const s=v(r+2,S.c+i);if(s&&s!=='No iniciado')(h.estado[fechaDe(i)]??={})[e]=s}return e}).filter(Boolean))
  for(let r=L.r+1;r<d.length;r++){const e=v(r,L.c);if(e)h.lib[e]={fila:r,g:v(r,L.c+1),s:+v(r,L.c+2)||3,r:String(v(r,L.c+3)||10),kg:+v(r,L.c+4)||null,d:+v(r,L.c+5)||0}}
  h.libre=L.r+1;while(v(h.libre,L.c))h.libre++
  for(let c=D.c+1;v(D.r,c)&&v(D.r,c)!=='PROGRESO DIARIO';c++){const k=String(v(D.r,c)).trim();h.habitos.push(k);h.cols[k]=c}
  for(let r=D.r+1;r<d.length;r++){const f=fecha(v(r,D.c));if(!f||f>hoy())continue;if(f===hoy())h.hoyFila=r;h.hab[f]=Object.fromEntries(h.habitos.map(k=>[k,v(r,h.cols[k])===true]))}
  for(let r=0;r<10;r++)(d[r]||[]).forEach((x,c)=>{if(x==='Peso'||x==='Altura'){const y=[v(r,c+1),v(r+1,c)].find(z=>typeof z==='number');if(y)h[x.toLowerCase()]=x==='Altura'&&y<3?y*100:y}})
  return h
}
async function cargar(){
  const hay=(await g('?fields=sheets.properties.title')).sheets.map(s=>s.properties.title)
  const faltan=['Registro','Perfil'].filter(x=>!hay.includes(x))
  if(faltan.length) await g(':batchUpdate',{requests:faltan.map(title=>({addSheet:{properties:{title}}}))})
  const todas=[...NOMBRES,'Registro','Perfil']
  const j=await g('/values:batchGet?valueRenderOption=UNFORMATTED_VALUE&'+todas.map(x=>'ranges='+x).join('&'))
  const val=j.valueRanges.map(x=>x.values||[])
  const db={},[reg,perf]=val.slice(4)
  NOMBRES.forEach((n,i)=>db[n]=hoja(n,val[i]))
  reg.forEach((r,i)=>{const h=db[r[1]];if(!h)return;const f=fecha(r[0]);((h.log[f]??={})[r[3]]??=[]).push({kg:+r[5]||0,reps:+r[6],v:r[8]||'',fila:i})})
  const semana=fechaDe(0),cambios=[]
  NOMBRES.forEach(n=>{
    const h=db[n],p=perf.findIndex(r=>r[0]===n),row=perf[p]||[]
    h.perfil={...JSON.parse(row[1]||'{}'),foto:row[2]||''};h.pFila=p<0?perf.length+NOMBRES.indexOf(n):p
    const nueva=row[3]&&row[3]!==semana
    if(nueva) h.estado={}
    h.filas.forEach(x=>{const f=fechaDe(x.i),antes=h.estado[f]?.[x.e]
      const ahora=antes||(h.log[f]?.[x.e]?'Completado':f<hoy()?'Cancelado':'No iniciado')
      if(nueva||(!antes&&ahora!=='No iniciado')) cambios.push(celda(n,x.r,x.c,ahora))})
    if(row[3]!==semana){cambios.push(celda('Perfil',h.pFila,0,n),celda('Perfil',h.pFila,3,semana))}
  })
  await escribir(cambios)
  return db
}
async function accion(db,n,q){
  const h=db[n],i=DIAS.indexOf(q.dia),f=fechaDe(i),data=[]
  const estado=s=>{h.filas.filter(x=>x.i===i&&x.e===q.ejercicio).forEach(x=>data.push(celda(n,x.r,x.c,s)))}
  const borrar=()=>(h.log[f]?.[q.ejercicio]||[]).forEach(x=>data.push({range:`Registro!A${x.fila+1}:I${x.fila+1}`,values:[Array(9).fill('')]}))
  if(q.action==='guardar'){
    const sets=q.sets.filter(s=>+s.reps>0).map(s=>({kg:+String(s.kg).replace(',','.')||0,reps:+s.reps}))
    if(!sets.length) throw new Error('Escribe las reps de al menos una serie')
    borrar();estado('Completado')
    const top=sets.reduce((a,b)=>b.kg>a.kg?b:a),par=PARES[q.ejercicio]
    const tipo=par?(q.carga||par[2]):'',nombre=filaDe(q.ejercicio,tipo),l=h.lib[nombre],base=h.lib[q.ejercicio]||{}
    if(l){data.push(celda(n,l.fila,h.L.c+3,top.reps));if(top.kg)data.push(celda(n,l.fila,h.L.c+4,top.kg))}
    else [nombre,base.g||'',base.s||3,top.reps,top.kg||'',base.d||90].forEach((x,k)=>data.push(celda(n,h.libre,h.L.c+k,x)))
    if(par) data.push(celda('Perfil',h.pFila,1,JSON.stringify({...h.perfil,foto:undefined,var:{...h.perfil.var,[q.ejercicio]:tipo}})))
    await g('/values/Registro:append?valueInputOption=RAW',{values:sets.map((s,k)=>[f,n,q.dia,q.ejercicio,k+1,s.kg,s.reps,new Date().toISOString(),nombre])})
  }
  if(q.action==='estado'){borrar();estado(q.estado)}
  if(q.action==='habito'){
    if(h.hoyFila<0) throw new Error('La fecha de hoy no está en la columna DÍAS')
    data.push(celda(n,h.hoyFila,h.cols[q.habito],!!q.valor))
  }
  if(q.action==='perfil'){
    const {foto,...resto}={...h.perfil,...q.datos}
    data.push(celda('Perfil',h.pFila,1,JSON.stringify(resto)),celda('Perfil',h.pFila,2,foto||''))
  }
  await escribir(data)
}
const estadoDe=(u,f,e)=>u.estado[f]?.[e]||(u.log[f]?.[e]?'Completado':f<hoy()?'Cancelado':'No iniciado')
const MAPA=[[/lumbar/,'espalda_baja','gluteos'],[/abdom|crunch|rodilla|plancha|rueda/,'abdominales','oblicuos'],[/aductor/,'cuadriceps'],[/talones|pantorrilla/,'gemelos'],[/femoral|rumano/,'isquios','gluteos'],[/hip thrust/,'gluteos','isquios'],[/sentadilla|prensa|hack|zancada|step|extensión de pierna/,'cuadriceps','gluteos'],[/peso muerto/,'espalda_baja','gluteos','isquios','trapecio'],[/pájaro|face/,'hombro_post','trapecio'],[/remo|jalón|domina|pull/,'dorsal','biceps','trapecio'],[/tr[ií]ceps|francés|fondos/,'triceps'],[/curl/,'biceps','antebrazo'],[/lateral/,'hombro_ant'],[/militar|hombro/,'hombro_ant','triceps'],[/./,'pecho','triceps','hombro_ant']]
function musculos(u){
  const m={}
  for(let i=0;i<=dow();i++){
    const f=fechaDe(i)
    for(const e of u.dias[i]){
      if(estadoDe(u,f,e)!=='Completado') continue
      const [,...ids]=MAPA.find(r=>r[0].test(e.toLowerCase()))
      ids.forEach((id,k)=>{
        const grande=/pecho|dorsal|baja|gluteos|cuadriceps|isquios/.test(id)
        const s=(u.lib[e]?.s||3)*(k?.5:1)
        m[id]??={score:0,series:0}
        m[id].series+=s
        m[id].score+=s/6*Math.max(0,1-(dow()-i)*24/(grande?72:48))
      })
    }
  }
  return m
}
function actividad(u){
  const xp=f=>Object.keys(u.log[f]||{}).length*10+Object.values(u.hab[f]||{}).filter(Boolean).length*20
  const dias=[...new Set([...Object.keys(u.log),...Object.keys(u.hab)])].filter(f=>f<=hoy()&&xp(f)).sort()
  let mejor=0,run=0
  dias.forEach((f,i)=>{run=i&&mas(dias[i-1],1)===f?run+1:1;mejor=Math.max(mejor,run)})
  const mes=Array.from({length:28},(_,i)=>xp(mas(hoy(),i-27)))
  return {anio:Array.from({length:371},(_,i)=>xp(mas(hoy(),i-370))),mes,mejor,historia:mes.slice(-7),xpTotal:dias.reduce((a,f)=>a+xp(f),0),tareas:Object.keys(u.log[hoy()]||{}).length}
}
// mejor marca de cada fila: la de la hoja o cualquiera del historial
function marcas(u){
  const rm=(kg,reps)=>kg*(1+Math.min(reps,12)/30),lib={}
  for(const [k,l] of Object.entries(u.lib)) lib[k]={...l,reps:parseInt(l.r)||8}
  for(const dia of Object.values(u.log)) for(const [e,sets] of Object.entries(dia)) for(const x of sets){
    const l=lib[x.v||filaDe(e,PARES[e]?.[2])]
    if(l&&x.kg&&rm(x.kg,x.reps)>rm(l.kg||0,l.reps)){l.kg=x.kg;l.reps=x.reps;l.r=String(x.reps)}
  }
  return lib
}
// Racha: solo rutina. Un día de entreno cuenta con al menos la mitad de sus ejercicios; el descanso suma sin cortar.
function rachas(u){
  const plan=f=>u.dias[(new Date(f+'T12:00:00Z').getUTCDay()+6)%7]
  const cumple=f=>{const p=plan(f);if(!p.length)return false
    const hechos=new Set([...Object.keys(u.log[f]||{}),...Object.entries(u.estado[f]||{}).filter(x=>x[1]==='Completado').map(x=>x[0])])
    return hechos.size>=Math.ceil(p.length/2)}
  const fechas=[...Object.keys(u.log),...Object.keys(u.estado)].filter(f=>f<=hoy()&&cumple(f)).sort()
  let run=0,mejor=0
  if(fechas.length) for(let f=fechas[0];f<=hoy();f=mas(f,1)){
    if(cumple(f)||(!plan(f).length&&run)) run++
    else if(plan(f).length&&f<hoy()) run=0
    mejor=Math.max(mejor,run)
  }
  return {racha:run,mejor,hoyListo:cumple(hoy())}
}
function persona(db,n){
  const s=db[n],u=s
  const activos=u.perfil.habitos||s.habitos.filter(h=>/CREATINA/i.test(h))
  const {racha,mejor,hoyListo}=rachas(u)
  return {nombre:n,sexo:s.sexo,musculos:musculos(s),racha,hoyListo,
    semana:s.dias.map((l,i)=>({enfoque:s.enfoque[i],ejercicios:l.map(e=>({nombre:e,estado:estadoDe(u,fechaDe(i),e)}))})),
    lifts:Object.entries(marcas(s)).flatMap(([k,l])=>{const p=Object.values(PARES).find(p=>p[1]===k);return p?(marcas(s)[p[0]]?.kg?[]:[[k,{...l,kg:l.kg*2}]]):[[k,l]]}).map(([k,l])=>({n:k.toLowerCase(),g:l.g,kg:u.kg[k]?.kg??l.kg,reps:u.kg[k]?.reps??(parseInt(l.r)||8)})).filter(l=>l.kg),
    habitos:s.habitos,activos,marcados:u.hab[hoy()]||{},foto:u.perfil.foto||'',
    peso:u.perfil.peso||s.peso||null,altura:u.perfil.altura||s.altura||null,edad:u.perfil.edad||null,
    ...actividad(u),mejor}
}
function rutina(db,n,dia){
  const u=db[n],i=DIAS.indexOf(dia),f=fechaDe(i)
  return {ejercicios:u.dias[i].map(e=>{
    const par=PARES[e],base=u.lib[e]||{}
    const datos=t=>{
      const nombre=filaDe(e,t),mio=x=>(u.log[x]?.[e]||[]).filter(s=>!par||(s.v||filaDe(e,par[2]))===nombre)
      const ant=Object.keys(u.log).filter(x=>x<f&&mio(x).length).sort().pop()
      return {anterior:ant?mio(ant):null,hoy:mio(f),kg:u.lib[nombre]?.kg||null}
    }
    const tipo=par?(u.perfil.var?.[e]||par[2]):/mancuerna|martillo/i.test(e)?'Mancuernas':''
    return {nombre:e,series:base.s||3,reps:base.r||'10',descanso:base.d||0,doble:!!par,tipo,vars:par?{Barra:datos('Barra'),Mancuernas:datos('Mancuernas')}:{[tipo]:datos(tipo)}}
  })}
}
export default async function handler(req,res){
  try{
    const q=req.body,yo=CODIGOS[String(q?.code).toUpperCase()]
    if(!yo) throw new Error('Código incorrecto')
    let db=await cargar()
    if(q.action==='rutina') return res.json({ok:true,rutina:rutina(db,yo,q.dia)})
    if(q.action!=='todo'){await accion(db,yo,q);db=await cargar()}
    res.json({ok:true,yo,gente:NOMBRES.map(n=>persona(db,n))})
  }catch(e){res.json({ok:false,error:e.message})}
}
