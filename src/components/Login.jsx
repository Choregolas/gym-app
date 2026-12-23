import {useState} from 'react'
export default function Login({onEnter,error}){
  const [c,setC]=useState('')
  return <form className="login" onSubmit={e=>{e.preventDefault();localStorage.code=c.trim().toUpperCase();onEnter()}}>
    <h1>Misiones diarias</h1><p>Ingresa tu código</p>
    <input value={c} onChange={e=>setC(e.target.value.replace(/\D/g,''))} inputMode="numeric" maxLength="4" type="password" aria-label="Código"/>
    <button className="main">Entrar</button>{error&&<p className="err">{error}</p>}
  </form>
}
