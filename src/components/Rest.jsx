import {useEffect,useState} from 'react'
let audio
export const prepararSonido=()=>{const C=window.AudioContext||window.webkitAudioContext;if(C){audio??=new C();audio.resume()}}
export default function Rest({fin,cerrar}){
  const [now,setNow]=useState(Date.now()),r=Math.max(0,Math.ceil((fin-now)/1000))
  useEffect(()=>{setNow(Date.now());const t=setInterval(()=>setNow(Date.now()),250);return()=>clearInterval(t)},[fin])
  useEffect(()=>{if(r)return;navigator.vibrate?.([400,150,400])
    if(audio){const o=audio.createOscillator();o.frequency.value=880;o.connect(audio.destination);o.start();o.stop(audio.currentTime+.6)}},[r])
  return <div className={'rest'+(r?'':' fin')}><span>{r?'Descanso':'Descanso terminado'}</span><b>{Math.floor(r/60)}:{String(r%60).padStart(2,'0')}</b><button onClick={cerrar}>{r?'Detener':'Cerrar'}</button></div>
}
