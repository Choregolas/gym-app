import {useState} from 'react'
export default function Login({onEnter,error}){
  const [c,setC]=useState('')
  return <form className="login" onSubmit={e=>{e.preventDefault();localStorage.code=c.trim().toUpperCase();onEnter()}}>
    <h1>Crew Gym</h1><p>Ingresa tu código</p>
    <input value={c} onChange={e=>setC(e.target.value)} autoCapitalize="characters" aria-label="Código"/>
    <button className="main">Entrar</button>{error&&<p className="err">{error}</p>}
  </form>
}
