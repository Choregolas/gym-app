import Avatar from '../components/Avatar'
export default function Profile({me,act,salir}){
  const foto=async e=>{const f=e.target.files[0];if(!f)return
    const img=await createImageBitmap(f),c=document.createElement('canvas'),s=Math.min(img.width,img.height);c.width=c.height=160
    c.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,160,160)
    act('perfil',{datos:{foto:c.toDataURL('image/jpeg',.75)}})}
  const save=e=>{e.preventDefault();act('perfil',{datos:Object.fromEntries([...new FormData(e.target)].filter(x=>x[1]).map(([k,v])=>[k,+v]))})}
  return <section className="panel"><header><Avatar p={me}/><h2>{me.nombre}</h2></header>
    <label>Foto de perfil<input type="file" accept="image/*" onChange={foto}/></label>
    <form onSubmit={save}>{['peso','altura','edad'].map(k=><label key={k}>{k} {k==='peso'?'(kg)':k==='altura'?'(cm)':''}<input name={k} type="number" step="any" defaultValue={me[k]??''}/></label>)}<button className="main">Guardar datos</button></form>
    <button onClick={salir}>Cerrar sesión</button></section>
}
