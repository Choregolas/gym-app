import {useEffect,useState} from 'react'
import {api} from './lib/api'
import Login from './components/Login'
import Overview from './pages/Overview'
import Icon from './components/Icon'
import Home from './pages/Home'
import Today from './pages/Today'
import Ranking from './pages/Ranking'
import Arena from './pages/Arena'
import Profile from './pages/Profile'
const TABS=['Inicio','Crew','Rutina','Ranking','Ring','Perfil']
export default function App(){
  const [data,setData]=useState(null),[tab,setTab]=useState('Inicio'),[err,setErr]=useState(''),[busy,setBusy]=useState(false),[v,setV]=useState(0)
  async function act(action,extra){
    setBusy(true);setErr('')
    try{const j=await api(action,extra);setData(j);if(action==='guardar'||action==='estado')setV(x=>x+1)}
    catch(e){setErr(e.message)}
    setBusy(false)
  }
  useEffect(()=>{if(localStorage.code)act('todo')},[])
  if(!data)return busy?<p className="login">Cargando</p>:<Login error={err} onEnter={()=>act('todo')}/>
  const {gente,yo}=data,me=gente.find(p=>p.nombre===yo),props={gente,yo,me,act}
  const Page={Inicio:Overview,Crew:Home,Rutina:Today,Ranking,Ring:Arena,Perfil:Profile}[tab]
  return <>{busy&&<div className="load"/>}<main key={tab}>{err&&<p className="err">{err}</p>}<Page key={tab==='Rutina'?v:0} {...props} salir={()=>{localStorage.removeItem('code');setData(null)}}/></main>
    <nav className="tabs">{TABS.map(t=><button key={t} className={t===tab?'sel':''} onClick={()=>setTab(t)}><Icon n={t}/>{t}</button>)}</nav></>
}
